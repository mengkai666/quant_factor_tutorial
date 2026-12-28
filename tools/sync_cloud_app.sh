#!/usr/bin/env bash
# 云端量化终端（cloud_web_app）一键同步、检查与发版脚本
# 用法：
#   bash tools/sync_cloud_app.sh [status|pull|check|deploy]
#   不传参数时默认执行 status

set -euo pipefail

# 定位仓库根目录，避免依赖当前工作目录
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="${REPO_ROOT}/cloud_web_app"
BRANCH="master"
REMOTE="origin"

# Cloud Run 配置（Starter Tier 免费托管）
GCP_PROJECT="inner-tube-94flp"
GCP_REGION="us-west2"
CLOUD_RUN_SERVICE="quant-terminal-web"
LIVE_URL="https://quant-alpha-desk.cloud.run"

ACTION="${1:-status}"

info() { printf "[信息] %s\n" "$*"; }
ok()   { printf "[通过] %s\n" "$*"; }
warn() { printf "[提醒] %s\n" "$*"; }
err()  { printf "[错误] %s\n" "$*" >&2; }

ensure_git_repo() {
  if ! git -C "${REPO_ROOT}" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    err "当前目录不是有效的 Git 仓库：${REPO_ROOT}"
    exit 1
  fi
}

fetch_remote_quiet() {
  if ! git -C "${REPO_ROOT}" fetch "${REMOTE}" "${BRANCH}" --quiet 2>/dev/null; then
    warn "拉取远端引用失败（可能离线或未配置 GitHub 凭据），以下仅展示本地状态。"
    return 1
  fi
  return 0
}

# 读取 Git 领先/落后提交数，输出到全局 AHEAD / BEHIND
compute_ahead_behind() {
  AHEAD=0
  BEHIND=0
  if git -C "${REPO_ROOT}" rev-parse --verify "${REMOTE}/${BRANCH}" >/dev/null 2>&1; then
    local counts
    counts="$(git -C "${REPO_ROOT}" rev-list --left-right --count "${REMOTE}/${BRANCH}...HEAD")"
    BEHIND="$(printf "%s" "${counts}" | awk '{print $1}')"
    AHEAD="$(printf "%s" "${counts}" | awk '{print $2}')"
  fi
}

# 若本机存在可用 gcloud，则读取线上 Cloud Run 当前流量的 git-sha 标签
query_live_revision_info() {
  LIVE_REV=""
  LIVE_GIT_SHA=""
  if ! command -v gcloud >/dev/null 2>&1; then
    return 1
  fi
  local raw
  raw="$(CLOUDSDK_CORE_INTERACTIVE_UX_STYLE=OFF gcloud run services describe "${CLOUD_RUN_SERVICE}" \
    --project="${GCP_PROJECT}" --region="${GCP_REGION}" \
    --format="value(status.latestReadyRevisionName,metadata.labels.git-sha)" 2>/dev/null || true)"
  if [ -z "${raw}" ]; then
    return 1
  fi
  LIVE_REV="$(printf "%s" "${raw}" | awk '{print $1}')"
  LIVE_GIT_SHA="$(printf "%s" "${raw}" | awk '{print $2}')"
  return 0
}

# 校验静态资源版本号与缓存名一致性
check_asset_versions() {
  local idx="${APP_DIR}/public/index.html"
  local sw="${APP_DIR}/public/sw.js"
  local has_issue=0

  if [ ! -f "${idx}" ] || [ ! -f "${sw}" ]; then
    warn "缺少 cloud_web_app/public/index.html 或 sw.js，跳过版本号一致性检查。"
    return 1
  fi

  local idx_vers sw_vers shell_ver data_ver
  idx_vers="$(grep -oE 'v=[0-9A-Za-z._-]+' "${idx}" | sort -u | tr '\n' ' ' | sed 's/ $//')"
  sw_vers="$(grep -oE 'v=[0-9A-Za-z._-]+' "${sw}" | sort -u | tr '\n' ' ' | sed 's/ $//')"
  shell_ver="$(grep -oE "qt-shell-v[0-9A-Za-z._-]+" "${sw}" | head -n1 || true)"
  data_ver="$(grep -oE "qt-data-v[0-9A-Za-z._-]+" "${sw}" | head -n1 || true)"

  if [ -z "${idx_vers}" ] || [ "${idx_vers}" != "${sw_vers}" ]; then
    warn "静态资源版本号不一致！index.html=[${idx_vers:-空}]，sw.js=[${sw_vers:-空}]"
    has_issue=1
  else
    ok "静态资源版本号一致：${idx_vers}"
  fi

  if [ -n "${shell_ver}" ] && [ -n "${data_ver}" ]; then
    local s_num d_num
    s_num="${shell_ver#qt-shell-v}"
    d_num="${data_ver#qt-data-v}"
    if [ "${s_num}" != "${d_num}" ]; then
      warn "sw.js 缓存后缀不一致：${shell_ver} vs ${data_ver}"
      has_issue=1
    else
      ok "sw.js 缓存版本一致：${shell_ver} / ${data_ver}"
    fi
  fi

  return "${has_issue}"
}

cmd_status() {
  ensure_git_repo
  local cur_branch head_sha app_sha dirty_count
  cur_branch="$(git -C "${REPO_ROOT}" rev-parse --abbrev-ref HEAD)"
  head_sha="$(git -C "${REPO_ROOT}" rev-parse --short HEAD)"
  app_sha="$(git -C "${REPO_ROOT}" log -1 --format=%h -- cloud_web_app || true)"

  info "仓库：${REPO_ROOT}"
  info "当前分支：${cur_branch}（HEAD=${head_sha}，cloud_web_app 最新提交=${app_sha:-无}）"

  fetch_remote_quiet || true
  compute_ahead_behind

  if [ "${BEHIND}" -gt 0 ] && [ "${AHEAD}" -gt 0 ]; then
    warn "本地与 ${REMOTE}/${BRANCH} 已分叉（领先 ${AHEAD} / 落后 ${BEHIND}），请先手动核对合并。"
  elif [ "${BEHIND}" -gt 0 ]; then
    warn "本地落后 ${REMOTE}/${BRANCH} 共 ${BEHIND} 个提交，建议先执行：bash tools/sync_cloud_app.sh pull"
  elif [ "${AHEAD}" -gt 0 ]; then
    warn "本地领先 ${REMOTE}/${BRANCH} 共 ${AHEAD} 个提交，别忘了推送：git push ${REMOTE} ${BRANCH}"
  else
    ok "本地与 ${REMOTE}/${BRANCH} 完全同步。"
  fi

  dirty_count="$(git -C "${REPO_ROOT}" status --porcelain | wc -l | tr -d ' ')"
  if [ "${dirty_count}" -gt 0 ]; then
    warn "工作区有 ${dirty_count} 项未提交变更："
    git -C "${REPO_ROOT}" status -s | sed 's/^/  /'
  else
    ok "工作区干净，无未提交改动。"
  fi

  if query_live_revision_info; then
    info "线上服务：${LIVE_URL}（修订版=${LIVE_REV}）"
    if [ -z "${LIVE_GIT_SHA}" ]; then
      warn "线上修订版尚未记录 git-sha 标签，下次使用 deploy 子命令发版时会自动写入。"
    elif [ "${LIVE_GIT_SHA}" = "${app_sha}" ]; then
      ok "线上代码与 cloud_web_app 最新提交一致（${LIVE_GIT_SHA}）。"
    else
      warn "线上版本（${LIVE_GIT_SHA}）与 cloud_web_app 最新提交（${app_sha}）不一致，若需上线请执行 deploy。"
    fi
  else
    info "本机未检测到可用 gcloud 登录态，跳过线上修订版比对（线上地址：${LIVE_URL}）。"
  fi
}

cmd_check() {
  ensure_git_repo
  local failed=0

  info "开始执行 cloud_web_app 同步与发版前检查..."

  fetch_remote_quiet || true
  compute_ahead_behind
  if [ "${BEHIND}" -gt 0 ]; then
    warn "本地落后 ${REMOTE}/${BRANCH} 共 ${BEHIND} 个提交（建议先 pull）。"
    failed=1
  elif [ "${AHEAD}" -gt 0 ]; then
    info "本地领先 ${REMOTE}/${BRANCH} 共 ${AHEAD} 个提交（发版验证后记得 push）。"
  else
    ok "Git 分支与 ${REMOTE}/${BRANCH} 已对齐。"
  fi

  # 1. 检查是否误暂存敏感文件或依赖目录
  local bad_staged
  bad_staged="$(git -C "${REPO_ROOT}" diff --cached --name-only | grep -E '(^|/)(\.env|node_modules/|bun\.lock$)' || true)"
  if [ -n "${bad_staged}" ]; then
    err "检测到不应提交的文件被暂存："
    printf "%s\n" "${bad_staged}" | sed 's/^/  /' >&2
    failed=1
  else
    ok "暂存区未发现 .env / node_modules / bun.lock。"
  fi

  # 2. 检查前端源码是否比构建产物新
  local bundle="${APP_DIR}/public/app.bundle.js"
  if [ -f "${bundle}" ]; then
    local newer_src=""
    for f in "${APP_DIR}/src/app.js" "${APP_DIR}/src/firebase-client.js"; do
      if [ -f "${f}" ] && [ "${f}" -nt "${bundle}" ]; then
        newer_src="${newer_src} $(basename "${f}")"
      fi
    done
    if [ -n "${newer_src}" ]; then
      warn "前端源码（${newer_src# }）比 public/app.bundle.js 更新，请先在 cloud_web_app 下运行 bun run build。"
      failed=1
    else
      ok "构建产物 public/app.bundle.js 不旧于前端源码。"
    fi
  else
    err "缺少构建产物 cloud_web_app/public/app.bundle.js。"
    failed=1
  fi

  # 3. 检查版本号一致性
  if ! check_asset_versions; then
    failed=1
  fi

  # 4. 检查 JS 语法
  if command -v node >/dev/null 2>&1; then
    if node --check "${APP_DIR}/lhb_seats.js" \
      && node --check "${APP_DIR}/server.js" \
      && node --check "${APP_DIR}/public/sw.js"; then
      ok "核心 JS 文件语法检查通过（lhb_seats.js / server.js / sw.js）。"
    else
      err "JS 语法检查未通过。"
      failed=1
    fi
  else
    warn "未检测到 node，跳过 JS 语法检查。"
  fi

  if [ "${failed}" -ne 0 ]; then
    warn "检查存在待处理项，请按上方提示修复后再发版或推送。"
    exit 1
  fi
  ok "全部检查通过！"
}

cmd_pull() {
  ensure_git_repo
  if [ -n "$(git -C "${REPO_ROOT}" status --porcelain)" ]; then
    err "工作区存在未提交改动，为避免覆盖已中止 pull。请先提交、暂存（git stash）或清理改动后再执行。"
    git -C "${REPO_ROOT}" status -s | sed 's/^/  /' >&2
    exit 1
  fi

  local before_sha after_sha
  before_sha="$(git -C "${REPO_ROOT}" rev-parse --short HEAD)"
  info "正在执行 git pull --rebase ${REMOTE} ${BRANCH} ..."
  git -C "${REPO_ROOT}" pull --rebase "${REMOTE}" "${BRANCH}"
  after_sha="$(git -C "${REPO_ROOT}" rev-parse --short HEAD)"

  if [ "${before_sha}" = "${after_sha}" ]; then
    ok "已是最新代码（${after_sha}），无需更新。"
  else
    ok "已从 ${before_sha} 更新到 ${after_sha}。"
    if git -C "${REPO_ROOT}" diff --name-only "${before_sha}..${after_sha}" | grep -q '^cloud_web_app/'; then
      warn "本次拉取包含 cloud_web_app/ 改动，如需同步到线上请执行：bash tools/sync_cloud_app.sh deploy"
    fi
  fi

  cmd_status
}

cmd_deploy() {
  ensure_git_repo
  if ! command -v bun >/dev/null 2>&1; then
    if [ -x "${HOME}/.bun/bin/bun" ]; then
      export PATH="${HOME}/.bun/bin:${PATH}"
    else
      err "未检测到 bun，无法构建前端产物。"
      exit 1
    fi
  fi
  if ! command -v node >/dev/null 2>&1; then
    err "未检测到 node，无法执行发版前语法检查。"
    exit 1
  fi
  if ! command -v gcloud >/dev/null 2>&1; then
    err "未检测到 gcloud CLI，请在已登录 Google Cloud 的开发环境中执行部署。"
    exit 1
  fi

  fetch_remote_quiet || true
  compute_ahead_behind
  if [ "${BEHIND}" -gt 0 ]; then
    err "本地落后 ${REMOTE}/${BRANCH} 共 ${BEHIND} 个提交，已阻止部署旧代码。请先执行：bash tools/sync_cloud_app.sh pull"
    exit 1
  fi

  info "步骤 1/4：构建前端产物并精简生产依赖..."
  (
    cd "${APP_DIR}"
    bun install
    bun run build
    rm -rf node_modules bun.lock
    bun install --production
  )

  info "步骤 2/4：校验 JS 语法与静态资源版本号..."
  node --check "${APP_DIR}/lhb_seats.js"
  node --check "${APP_DIR}/server.js"
  node --check "${APP_DIR}/public/sw.js"
  check_asset_versions || warn "版本号存在提示项，请确认手机端 PWA 缓存是否需要递增 ?v=..."

  local short_sha deploy_label
  short_sha="$(git -C "${REPO_ROOT}" rev-parse --short HEAD)"
  deploy_label="${short_sha}"
  if [ -n "$(git -C "${REPO_ROOT}" status --porcelain -- cloud_web_app)" ]; then
    deploy_label="${short_sha}-dirty"
    warn "检测到 cloud_web_app/ 存在未提交改动，线上标签将标记为 git-sha=${deploy_label}，验收后请及时提交并推送。"
  fi

  info "步骤 3/4：部署到 Cloud Run（${CLOUD_RUN_SERVICE}，标签 git-sha=${deploy_label}）..."
  (
    cd "${APP_DIR}"
    CLOUDSDK_CORE_INTERACTIVE_UX_STYLE=OFF gcloud alpha run deploy "${CLOUD_RUN_SERVICE}" \
      --project="${GCP_PROJECT}" \
      --source . \
      --no-build \
      --base-image=nodejs22 \
      --run-upload \
      --region="${GCP_REGION}" \
      --allow-unauthenticated \
      --max=1 \
      --no-cpu-boost \
      --labels="managed-by=antigravity,git-sha=${deploy_label}" \
      --quiet
  )

  ok "步骤 4/4：部署完成！访问地址：${LIVE_URL}"
  if [ "${AHEAD}" -gt 0 ] || [ -n "$(git -C "${REPO_ROOT}" status --porcelain -- cloud_web_app)" ]; then
    warn "别忘了完成代码收口：git add . && git commit && git push ${REMOTE} ${BRANCH}"
  fi
}

case "${ACTION}" in
  status) cmd_status ;;
  pull)   cmd_pull ;;
  check)  cmd_check ;;
  deploy) cmd_deploy ;;
  *)
    err "不支持的子命令：${ACTION}（可用：status | pull | check | deploy）"
    exit 1
    ;;
esac
