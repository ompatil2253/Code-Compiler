const htmlCode = document.getElementById("htmlCode");
const cssCode = document.getElementById("cssCode");
const jsCode = document.getElementById("jsCode");
const runBtn = document.getElementById("runBtn");
const clearBtn = document.getElementById("clearBtn");
const outputFrame = document.getElementById("outputFrame");

runBtn.addEventListener("click", () => {
  const html = htmlCode.value;
  const css = `<style>${cssCode.value}</style>`;
  const js = `<script>${jsCode.value}<\/script>`;
  const content = html + css + js;

  outputFrame.srcdoc = content;
});

clearBtn.addEventListener("click", () => {
  htmlCode.value = "";
  cssCode.value = "";
  jsCode.value = "";
  outputFrame.srcdoc = "";
});
