export async function readJsonBody(request, maxSize) {
  // Check whether a request body exists
  if (!request.body) {
    return {
      success: false,
      error: "Request body is missing.",
      status: 400,
    };
  }

  const reader = request.body.getReader();

  const chunks = [];
  let totalSize = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      totalSize += value.byteLength;

      // Reject oversized requests
      if (totalSize > maxSize) {
        try {
          await reader.cancel();
        } catch {
          // Ignore cancellation errors
        }

        return {
          success: false,
          error: "Request body is too large.",
          status: 413,
        };
      }

      chunks.push(value);
    }
  } catch {
    return {
      success: false,
      error: "Could not read request body.",
      status: 400,
    };
  } finally {
    reader.releaseLock();
  }

  // Combine all received chunks
  const body = new Uint8Array(totalSize);

  let offset = 0;

  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  // Convert bytes into readable text
  try {
    const jsonText = new TextDecoder("utf-8", {
      fatal: true,
    }).decode(body);

    const data = JSON.parse(jsonText);

    return {
      success: true,
      data,
    };
  } catch {
    return {
      success: false,
      error: "Invalid JSON format.",
      status: 400,
    };
  }
}
