/* =========================================================
   Paper Dream Production — main.js
   ========================================================= */

{
  /* ヘッダー：スクロールで背景を付ける */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* スマホメニュー */
  const menuBtn = document.getElementById("menuBtn");
  const setMenu = open => {
    header.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  };
  menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("open")));
  document.querySelectorAll(".gnav a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* コピーライトの年 */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* お問い合わせフォーム：送信はどこにも届かない設定（入力チェックのあと受付停止中の案内を表示） */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", e => {
    e.preventDefault();
    status.classList.remove("err");
    const bad = [...form.querySelectorAll("[required]")].find(el =>
      el.type === "checkbox" ? !el.checked : !el.value.trim() || !el.checkValidity()
    );
    if (bad) {
      status.textContent = bad.type === "checkbox"
        ? "内容の取り扱いへの同意にチェックを入れてください。"
        : "必須項目を正しく入力してください。";
      status.classList.add("err");
      bad.focus();
      return;
    }
    status.textContent = "現在、フォームからのお問い合わせは受け付けておりません。";
  });
}
