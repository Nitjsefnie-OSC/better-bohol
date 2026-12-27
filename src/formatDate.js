const format = new Intl.DateTimeFormat('en-PH', { dateStyle: 'long', timeZone: 'Asia/Manila' })

export const formatDate = value => format.format(new Date(value))
