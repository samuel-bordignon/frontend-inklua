import qrcode from 'qrcode'

export async function CodQrcode(codBilhete){

return await qrcode.toDataURL(codBilhete)

}