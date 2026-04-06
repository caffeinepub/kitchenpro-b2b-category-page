export function AnnouncementBar() {
  return (
    <div style={{ backgroundColor: "#0055CC" }} className="w-full py-2 px-4">
      <p className="text-center text-white text-xs font-semibold tracking-wide">
        Gratis verzending vanaf €500&nbsp;&nbsp;|&nbsp;&nbsp;Vakkundig advies:{" "}
        <a
          href="tel:0201234567"
          className="underline underline-offset-2 hover:opacity-90"
        >
          020-123 4567
        </a>
      </p>
    </div>
  );
}
