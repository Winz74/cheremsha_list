import { toast } from 'react-toastify'

export const checkToast = () => {
    const now = new Date()
    const hour = now.getHours()
    if (hour > 4 && hour < 12) return
    const key = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}`
    if (!localStorage.getItem(key)) {
        localStorage.setItem(key, key)
        toast.success('Проверь вытяжку', {
            type: 'warning',
            autoClose: false,
            closeOnClick: true,
        })
    }
}
