import { useState } from "react";
import { avatarTone, personPhoto } from "../../config/appConfigImages";
import { initialsFromName } from "../../utils/format";

/**
 * Yumaloq avatar: avval rasm, xato bo'lsa pastel rangli bosh harflar.
 */
export default function PersonAvatar({
  id,
  name,
  size = "size-8",
  className = "",
}) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-full ring-1 ring-line ${size} ${
        failed ? avatarTone(id) : "bg-canvas"
      } ${className}`}
    >
      {failed ? (
        <span className="text-[11px] font-semibold">
          {initialsFromName(name)}
        </span>
      ) : (
        <img
          src={personPhoto(id)}
          alt=""
          loading="lazy"
          className="size-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
