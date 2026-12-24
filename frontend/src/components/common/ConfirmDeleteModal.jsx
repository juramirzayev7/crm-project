import { LuTriangleAlert } from "react-icons/lu";
import Modal from "./Modal";

/**
 * O'chirishni tasdiqlash modali. `onConfirm` async bo'lishi mumkin.
 */
export default function ConfirmDeleteModal({
  open,
  onClose,
  onConfirm,
  name,
  title = "Yozuvni o'chirish",
  description = "Bu amalni bekor qilib bo'lmaydi. Yozuv butunlay o'chiriladi.",
  confirmText = "O'chirish",
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={loading ? undefined : onClose}
      title={title}
      size="sm"
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-line bg-surface px-3.5 text-[13px] font-medium text-ink transition hover:bg-canvas disabled:opacity-60"
          >
            Bekor qilish
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-rose-600 px-3.5 text-[13px] font-medium text-white shadow-sm transition hover:bg-rose-700 focus:ring-2 focus:ring-rose-500/30 focus:outline-none disabled:opacity-60"
          >
            {loading ? "O'chirilmoqda..." : confirmText}
          </button>
        </>
      }
    >
      <div className="flex gap-3.5">
        <div className="grid size-10 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-600 ring-1 ring-rose-100">
          <LuTriangleAlert className="size-5" />
        </div>
        <div className="min-w-0">
          <p className="text-[13px] leading-6 text-ink">
            {name ? (
              <>
                <span className="font-semibold">{name}</span> nomli yozuvni
                o'chirmoqchimisiz?
              </>
            ) : (
              "Tanlangan yozuvni o'chirmoqchimisiz?"
            )}
          </p>
          <p className="mt-1 text-[12.5px] leading-5 text-muted">
            {description}
          </p>
        </div>
      </div>
    </Modal>
  );
}
