import { deletePhoto, updateReaction, type Reaction, type UpdateReactionPayload } from "../../api/photo";

export default class Photo {
    id: string;
    creator: string;
    src: string;
    reactions: Reaction[];
    dateTaken: string;

    constructor(id: string, creator: string, src: string, reactions: Reaction[], dateTaken: string) {
        this.id = id;
        this.creator = creator;
        this.src = src;
        this.reactions = reactions;
        this.dateTaken = dateTaken;
    }

    /**
     * Trigger client-side download of photo from image source
     */
    public async download() {
        // 1. Fetch the image data directly
        const response = await fetch(this.src);
        const blob = await response.blob();

        // 2. Create a local object URL pointing to the binary blob data
        const blobUrl = URL.createObjectURL(blob);

        // 3. Download the local blob URL
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = "";
        
        document.body.appendChild(link);
        link.click();
        
        // Clean up both the DOM node and the object URL memory
        document.body.removeChild(link);
        URL.revokeObjectURL(blobUrl);
    }

    public async delete() {
        await deletePhoto(this.id);
    }

    public async updateReaction(payload : UpdateReactionPayload) {
        await updateReaction(this.id, payload);
    }

    public getFormattedDateTaken() {
        const dateTaken = new Date(this.dateTaken);
        return dateTaken.toLocaleString('en-US', {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: 'numeric',
            minute: '2-digit'
        });
    }
}