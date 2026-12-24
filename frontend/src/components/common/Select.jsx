/** Select maydoni (filtr va formalar uchun). */
export default function Select({
  id,
  value,
  onChange,
  children,
  className = "",
  ...props
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      className={`field-base h-9 cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2364748b%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:14px] bg-[position:right_10px_center] bg-no-repeat pr-8 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}
