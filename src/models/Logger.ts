class Logger {
    public Log(message: string) {
        const date = new Date();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        const log = `[${hours}:${minutes}] ${message}`
        console.log(log);
    }
}

export default Logger;