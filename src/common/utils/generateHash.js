import bcrypt from "bcrypt";

export const generateHash = async (plainText) => {
    let encryptedData = await bcrypt.hash(plainText, 8)
    return encryptedData
}
export const compareHash = async (plainText, cipherText) => {
    let isMatched = await bcrypt.compare(plainText,cipherText)
    return isMatched
}