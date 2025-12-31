let cropper;
const upload = document.getElementById("upload");
const image = document.getElementById("image");
const modal = document.getElementById("crop-modal");
const result = document.getElementById("result");

upload.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        image.src = reader.result;
        modal.style.display = "flex";

        cropper = new Cropper(image, {
            aspectRatio: 16 / 9,   // change as needed
            viewMode: 1,
            autoCropArea: 1,
        });
    };
    reader.readAsDataURL(file);
});

document.getElementById("cropBtn").onclick = () => {
    const canvas = cropper.getCroppedCanvas({
        width: 1200,
        height: 675
    });

    result.src = canvas.toDataURL("image/jpeg", 0.9);
    modal.style.display = "none";
    cropper.destroy();
};

document.getElementById("cancelBtn").onclick = () => {
    modal.style.display = "none";
    cropper.destroy();
};
