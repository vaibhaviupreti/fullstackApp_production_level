// format all reponses in the same way
export function formatResponse(code = 200, message = '') {
  return {
    statusCode: code,
    success: code >= 300,
    message,
  }
}
