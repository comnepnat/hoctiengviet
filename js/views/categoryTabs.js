/** Thanh chủ đề vẽ lại sau mỗi lần chọn: cuộn ngang để chủ đề đang chọn nằm giữa, không nhảy về đầu */
export function centerActiveTab(root) {
  const bar = root.querySelector('.category-tabs');
  const active = bar?.querySelector('.category-tab.is-active');
  if (!active) return;
  const barBox = bar.getBoundingClientRect();
  const tabBox = active.getBoundingClientRect();
  bar.scrollLeft += tabBox.left - barBox.left - (barBox.width - tabBox.width) / 2;
}
