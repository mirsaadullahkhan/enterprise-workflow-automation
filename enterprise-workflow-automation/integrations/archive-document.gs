/** Illustrative Google Apps Script snippet, not the original deployment.
 * Configure an approved host and destination through Script Properties.
 * Before production use, verify endpoint, authorization, permissions, and content limits.
 */
function archiveDocument(pdfUrl, fileName) {
  const props = PropertiesService.getScriptProperties();
  const approvedHost = props.getProperty('APPROVED_PDF_HOST');
  const folderId = props.getProperty('APPROVED_FOLDER_ID');
  if (!approvedHost || !/^[a-z0-9.-]+$/i.test(approvedHost) || !folderId) throw new Error('Missing or invalid configuration');
  if (!pdfUrl.startsWith('https://' + approvedHost + '/')) throw new Error('Unapproved URL');
  if (!/^[a-z0-9_-]+\.pdf$/i.test(fileName)) throw new Error('Invalid file name');
  const response = UrlFetchApp.fetch(pdfUrl, {muteHttpExceptions: true, followRedirects: false});
  if (response.getResponseCode() !== 200) throw new Error('PDF retrieval failed');
  const blob = response.getBlob();
  if (!/^application\/pdf(?:;|$)/i.test(blob.getContentType())) throw new Error('Unexpected content type');
  return DriveApp.getFolderById(folderId).createFile(blob.setName(fileName)).getId();
}
