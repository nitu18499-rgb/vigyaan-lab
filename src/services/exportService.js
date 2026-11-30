// Export the lab journal as .txt or .pdf.
// Android/iOS: creates a file and opens the share sheet (Save to Files / Drive / WhatsApp...).
// Web: downloads the .txt directly; for PDF opens the print dialog (choose "Save as PDF").
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy'; // SDK 54+: the classic file API lives here
import * as Sharing from 'expo-sharing';
import * as Print from 'expo-print';

export async function exportTxt(text) {
  const name = `VigyaanLab_Journal_${Date.now()}.txt`;

  if (Platform.OS === 'web') {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return { ok: true };
  }

  const uri = FileSystem.cacheDirectory + name;
  await FileSystem.writeAsStringAsync(uri, text, { encoding: FileSystem.EncodingType.UTF8 });
  if (!(await Sharing.isAvailableAsync())) return { ok: false, message: 'Sharing is not available on this device.' };
  await Sharing.shareAsync(uri, {
    mimeType: 'text/plain',
    dialogTitle: 'Save or share Lab Journal (.txt)',
    UTI: 'public.plain-text',
  });
  return { ok: true };
}

export async function exportPdf(html) {
  if (Platform.OS === 'web') {
    await Print.printAsync({ html });
    return { ok: true };
  }
  const { uri } = await Print.printToFileAsync({ html });
  if (!(await Sharing.isAvailableAsync())) return { ok: false, message: 'Sharing is not available on this device.' };
  await Sharing.shareAsync(uri, {
    mimeType: 'application/pdf',
    dialogTitle: 'Save or share Lab Journal (PDF)',
    UTI: 'com.adobe.pdf',
  });
  return { ok: true };
}
