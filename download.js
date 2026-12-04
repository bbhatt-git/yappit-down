const downloadButton = document.querySelector("#download-link");
const platformNote = document.querySelector("#platform-note");

if (/android/i.test(navigator.userAgent)) {
  platformNote.textContent = "";
} else {
  platformNote.textContent = "For Android phones and tablets.";
}

downloadButton?.addEventListener("click", () => {
  platformNote.textContent = "Open the downloaded APK to install Yappit.";
});
