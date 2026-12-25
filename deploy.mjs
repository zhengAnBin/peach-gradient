import { execFileSync } from 'node:child_process';

// Publish only committed static assets. A regular push rejects concurrent edits.
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
if (git('branch', '--show-current') !== 'main' || git('status', '--porcelain')) {
  throw new Error('请先在 main 分支上提交源码和构建产物。');
}
git('fetch', 'origin', 'main', 'gh-pages');
if (git('rev-parse', 'HEAD') !== git('rev-parse', 'origin/main')) {
  throw new Error('请确保本地 main 与 origin/main 一致。');
}
const tree = git('rev-parse', 'HEAD:docs');
const parent = git('rev-parse', 'origin/gh-pages');
if (tree !== git('rev-parse', `${parent}^{tree}`)) {
  const next = git('commit-tree', tree, '-p', parent, '-m', `Publish ${git('rev-parse', '--short', 'HEAD')}`);
  git('push', 'origin', `${next}:refs/heads/gh-pages`);
  console.log('已推送 gh-pages，等待 GitHub Pages 部署。');
} else {
  console.log('gh-pages 与 main/docs 一致，无需重复发布。');
}
