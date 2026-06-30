import QRCode from "qrcode";

export async function generateQrCodeDataUrl(content: string): Promise<string> {
  return QRCode.toDataURL(content.trim(), {
    width: 256,
    margin: 2,
    color: {
      dark: "#111111",
      light: "#FFFFFF",
    },
  });
}
