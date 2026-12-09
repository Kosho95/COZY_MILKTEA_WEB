// Biến một phần tử không phải <button> thành nút dùng được bằng bàn phím (Enter / Space)
export function pressable(handler, { pressed, label } = {}) {
  return {
    role: 'button',
    tabIndex: 0,
    onClick: handler,
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler(e);
      }
    },
    ...(pressed !== undefined ? { 'aria-pressed': pressed } : {}),
    ...(label ? { 'aria-label': label } : {}),
  };
}
