import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_mobile } from "./emoji_mobile.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_device_report_text() {
  "What the way to send a device report is called - said as exactly what the tap does and nothing more.";
  "Named once as the trouble a reader would tap it for, and changed on 2026-11-09 because that wording was a bug report, and a bug report promises somebody reads it - nothing here tells anyone a report arrived. 'User data' was turned down too: it reads as the reader's own notes and history, while what goes up is the screen, the browser and the names and sizes of what is saved, never the saved values.";
  let texts = {
    eng: " Upload device info",
    urd: " ڈیوائس کی معلومات اپ لوڈ کریں",
    tgl: " I-upload ang impormasyon ng device",
    spa: " Enviar información del dispositivo",
    por: " Enviar informações do dispositivo",
    ind: " Kirim info perangkat",
    fra: " Envoyer les infos de l'appareil",
    jpn: " 端末情報を送信",
    vie: " Gửi thông tin thiết bị",
    swh: " Tuma taarifa za kifaa",
    ukr: " Надіслати дані про пристрій",
    pol: " Wyślij informacje o urządzeniu",
    ron: " Trimiteți informații despre dispozitiv",
    deu: " Geräteinformationen hochladen",
    rus: " Отправить сведения об устройстве",
    hin: " डिवाइस की जानकारी भेजें",
    ben: " ডিভাইসের তথ্য পাঠান",
    cmn: " 上传设备信息",
    tam: " சாதனத் தகவலைப் பதிவேற்றுங்கள்",
    hat: " Voye enfòmasyon aparèy la",
    npi: " उपकरणको जानकारी पठाउनुहोस्",
    translated_from: {
      urd: " Upload device info",
      tgl: " Upload device info",
      spa: " Upload device info",
      por: " Upload device info",
      ind: " Upload device info",
      fra: " Upload device info",
      jpn: " Upload device info",
      vie: " Upload device info",
      swh: " Upload device info",
      ukr: " Upload device info",
      pol: " Upload device info",
      ron: " Upload device info",
      deu: " Upload device info",
      rus: " Upload device info",
      hin: " Upload device info",
      ben: " Upload device info",
      cmn: " Upload device info",
      tam: " Upload device info",
      hat: " Upload device info",
      npi: " Upload device info",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let left = emoji_mobile();
  let text = text_combine(left, label);
  return text;
}
