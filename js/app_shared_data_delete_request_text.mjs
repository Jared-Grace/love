import { app_shared_text_reader_language } from "./app_shared_text_reader_language.mjs";
import { emoji_wastebasket } from "./emoji_wastebasket.mjs";
import { text_combine } from "./text_combine.mjs";
export function app_shared_data_delete_request_text() {
  "What the way to ask for this phone's sent data to be deleted is called - said as a request, because the tap asks and somebody then deletes; it does not delete anything itself.";
  let texts = {
    eng: " Request data deletion",
    urd: " ڈیٹا حذف کرنے کی درخواست کریں",
    tgl: " Humiling na burahin ang data",
    spa: " Solicitar la eliminación de datos",
    por: " Solicitar a exclusão de dados",
    ind: " Minta penghapusan data",
    fra: " Demander la suppression des données",
    jpn: " データの削除を依頼",
    vie: " Yêu cầu xóa dữ liệu",
    swh: " Omba data yako ifutwe",
    ukr: " Попросити видалити дані",
    pol: " Poproś o usunięcie danych",
    ron: " Cereți ștergerea datelor",
    deu: " Löschung der Daten beantragen",
    rus: " Запросить удаление данных",
    hin: " डेटा मिटाने का अनुरोध करें",
    ben: " তথ্য মুছে ফেলার অনুরোধ করুন",
    cmn: " 申请删除数据",
    tam: " தரவை நீக்கக் கோருங்கள்",
    hat: " Mande pou efase done yo",
    npi: " डाटा मेटाउन अनुरोध गर्नुहोस्",
    translated_from: {
      urd: " Request data deletion",
      tgl: " Request data deletion",
      spa: " Request data deletion",
      por: " Request data deletion",
      ind: " Request data deletion",
      fra: " Request data deletion",
      jpn: " Request data deletion",
      vie: " Request data deletion",
      swh: " Request data deletion",
      ukr: " Request data deletion",
      pol: " Request data deletion",
      ron: " Request data deletion",
      deu: " Request data deletion",
      rus: " Request data deletion",
      hin: " Request data deletion",
      ben: " Request data deletion",
      cmn: " Request data deletion",
      tam: " Request data deletion",
      hat: " Request data deletion",
      npi: " Request data deletion",
    },
  };
  let label = app_shared_text_reader_language(texts);
  let left = emoji_wastebasket();
  let text = text_combine(left, label);
  return text;
}
