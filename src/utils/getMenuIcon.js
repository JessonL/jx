/**
 统一门户左侧图标显示
 */
export const getMenuIcon = function (icon, deep) {
  if (icon) {
    if (icon === 'caidan-kong21') {
      return '';
    } else {
      return icon;
    }
  } else {
    if (deep === 0) {
      return 'caidan-1Jmoren';
    } else if (deep === 1) {
      return 'caidan-2Jmoren';
    } else if (deep === 2) {
      return 'caidan-3Jmoren';
    } else {
      if (window.unlimitedMenuOpen === 'yes') {
        return '';
      } else {
        return 'caidan-3Jmoren';
      }
    }
  };
};

// 处理菜单树，设置parent、unlimitIsShowIcon、heightLight字段
// parent(父项)、unlimitIsShowIcon(无限菜单图标占位判断)、heightLight(高亮字段)
export function processTree(menuTree) {
  if (!menuTree || !Array.isArray(menuTree)) return;

  function dfs(node, parent) {
    node.parent = parent; // 添加父节点

    if (node.children && node.children.length > 0) {
      let hasNonEmptyValue = false;

      // 检查子节点的icon是否非空
      for (const child of node.children) {
        if (child?.meta?.icon !== '') {
          hasNonEmptyValue = true;
          break;
        }
      }

      // 设置子节点的unlimitIsShowIcon、heightLight
      for (const child of node.children) {
        child.unlimitIsShowIcon = hasNonEmptyValue;
        child.heightLight = false;
        dfs(child, node); // 继续递归处理子节点
      }
    }
  }

  for (const node of menuTree) {
    dfs(node, null); // 从根节点开始递归
  }
}
