import qrcode
from pathlib import Path


def generate_qr_code(
    url: str,
    filename: str = "rb_smartorder_qr.png",
):
    output_dir = Path("data/qr")
    output_dir.mkdir(parents=True, exist_ok=True)

    output_path = output_dir / filename

    qr = qrcode.QRCode(
        version=1,
        box_size=10,
        border=4,
    )

    qr.add_data(url)
    qr.make(fit=True)

    image = qr.make_image()
    image.save(output_path)

    return str(output_path)