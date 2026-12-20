// singleton
export class LoggingService {
    // bez awaitu, nemusím na to čekat
    public log(message: string) {
        const url = process.env.LOGGING_URL;
        if (!url) {
            console.log("Logging URL not set");
            return;
        }
        fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({content: message}),
        });
    }
}