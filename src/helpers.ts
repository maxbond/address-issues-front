export const getErrorMessage = (err: unknown, defaultMessage: string) =>
  err?.response?.data?.message || err?.message || defaultMessage

export const getErrorsBag = (err: unknown) => err?.response?.data?.errors || null

export const trailingSlash = (str: string) => (!str.endsWith('/') ? str + '/' : str)

export const combineDate = (formData?: string, formTime?: string) =>
  new Date(formData + ' ' + formTime).toJSON()
