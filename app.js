// 썸네일 교체: 업로드한 이미지를 [data-slot] 영역에 끼워 넣고 (브라우저에 저장) 두 페이지 모두에 반영.
// 파일로 고정하고 싶으면 아래 DEFAULT_THUMB 에 경로를 적으세요. 예: "thumbnail.png"
const DEFAULT_THUMB = "thumb.png";
const KEY = "narae-mock-thumb";

function getThumb() {
  try { return localStorage.getItem(KEY) || DEFAULT_THUMB; } catch (e) { return DEFAULT_THUMB; }
}

function apply() {
  const src = getThumb();
  document.querySelectorAll("[data-slot]").forEach((el) => {
    if (src) {
      el.classList.remove("ph");
      el.innerHTML = '<img src="' + src + '" alt="">';
    } else {
      el.classList.add("ph");
      el.textContent = "여기에 내 썸네일 (우측 하단 버튼으로 업로드)";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const bar = document.createElement("div");
  bar.className = "uploader";
  bar.innerHTML =
    '<label>썸네일 업로드<input type="file" accept="image/*"></label><button type="button">초기화</button>';
  document.body.appendChild(bar);

  bar.querySelector("input").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try { localStorage.setItem(KEY, r.result); } catch (err) { alert("이미지가 너무 커요. 더 작은 파일로 시도해주세요."); }
      apply();
    };
    r.readAsDataURL(f);
  });
  bar.querySelector("button").addEventListener("click", () => {
    try { localStorage.removeItem(KEY); } catch (e) {}
    apply();
  });

  apply();
});
