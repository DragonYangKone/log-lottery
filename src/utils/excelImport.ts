import * as XLSX from 'xlsx'
import { addOtherInfo } from './index'

/**
 * 简单的Excel导入函数（不使用Worker）
 */
export async function importExcelFile(file: File): Promise<any[]> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        
        reader.onload = (e) => {
            try {
                const data = e.target?.result
                if (!data) {
                    reject(new Error('文件读取失败'))
                    return
                }
                
                // 读取Excel文件
                const workbook = XLSX.read(data, { type: 'array' })
                const firstSheet = workbook.Sheets[workbook.SheetNames[0]]
                
                // 转换为JSON
                const jsonData = XLSX.utils.sheet_to_json(firstSheet)
                
                if (!jsonData || jsonData.length === 0) {
                    reject(new Error('Excel文件为空'))
                    return
                }
                
                // 添加其他信息
                const processedData = addOtherInfo(jsonData)
                resolve(processedData)
            } catch (error: any) {
                reject(new Error(`Excel解析失败: ${error.message}`))
            }
        }
        
        reader.onerror = () => {
            reject(new Error('文件读取失败'))
        }
        
        reader.readAsArrayBuffer(file)
    })
}

/**
 * 验证Excel文件模板
 */
export function validateExcelTemplate(data: any[], requiredHeaders: string[]): boolean {
    if (!data || data.length === 0) return false
    
    const headers = Object.keys(data[0])
    
    // 检查是否包含所有必需的表头
    return requiredHeaders.every(header => 
        headers.some(h => h.toLowerCase() === header.toLowerCase())
    )
}