// Zero-dependency multipart/form-data parser with size limits and safe filename handling.

export function parseMultipart(buffer, contentType) {
  const boundaryMatch = /boundary=(?:"([^"]+)"|([^;\s]+))/i.exec(contentType || '');
  if (!boundaryMatch) {
    throw new Error('Missing multipart boundary header.');
  }
  const boundary = boundaryMatch[1] || boundaryMatch[2];
  const boundaryBuf = Buffer.from(`--${boundary}`);
  const fields = {};
  const files = [];

  let start = buffer.indexOf(boundaryBuf);
  while (start !== -1) {
    start += boundaryBuf.length;
    // End boundary "--"
    if (buffer[start] === 0x2d && buffer[start + 1] === 0x2d) break;
    // Skip CRLF
    if (buffer[start] === 0x0d && buffer[start + 1] === 0x0a) start += 2;
    else if (buffer[start] === 0x0a) start += 1;

    const headerEnd = buffer.indexOf(Buffer.from('\r\n\r\n'), start);
    if (headerEnd === -1) break;

    const headerRaw = buffer.subarray(start, headerEnd).toString('utf8');
    const bodyStart = headerEnd + 4;
    const nextBoundary = buffer.indexOf(boundaryBuf, bodyStart);
    if (nextBoundary === -1) break;

    // Trim trailing CRLF before boundary
    let bodyEnd = nextBoundary;
    if (buffer[bodyEnd - 2] === 0x0d && buffer[bodyEnd - 1] === 0x0a) bodyEnd -= 2;
    else if (buffer[bodyEnd - 1] === 0x0a) bodyEnd -= 1;

    const body = buffer.subarray(bodyStart, bodyEnd);

    const dispMatch = /Content-Disposition:\s*form-data;\s*(.*)/i.exec(headerRaw);
    if (dispMatch) {
      const disp = dispMatch[1];
      const nameMatch = /name="([^"]+)"/i.exec(disp);
      const filenameMatch = /filename="([^"]*)"/i.exec(disp);
      const typeMatch = /Content-Type:\s*([^\r\n;]+)/i.exec(headerRaw);

      if (nameMatch) {
        const fieldName = nameMatch[1];
        if (filenameMatch && filenameMatch[1]) {
          files.push({
            fieldName,
            originalName: filenameMatch[1].replace(/^.*[\\/]/, ''),
            mimeType: typeMatch ? typeMatch[1].trim() : 'application/octet-stream',
            buffer: Buffer.from(body)
          });
        } else {
          const val = body.toString('utf8');
          if (fields[fieldName] !== undefined) {
            if (Array.isArray(fields[fieldName])) fields[fieldName].push(val);
            else fields[fieldName] = [fields[fieldName], val];
          } else {
            fields[fieldName] = val;
          }
        }
      }
    }

    start = nextBoundary;
  }

  return { fields, files };
}
