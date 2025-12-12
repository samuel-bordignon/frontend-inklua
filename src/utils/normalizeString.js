export default function normalizeString(string){

    return string
    .normalize("NFD")
    .replace(/[^a-zA-Z0-9]/g, '')
    .toLowerCase()

}