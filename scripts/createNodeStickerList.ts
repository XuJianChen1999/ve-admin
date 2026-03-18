import { fileURLToPath } from 'url'
import path from 'path'
import fs from 'fs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const fileDest = path.join(__dirname, '../src/assets/mind-map/svg')
const targetDest = path.join(__dirname, '../src/components/mind-map/config/sticker.ts')

const run = (dir) => {
  if (!fs.existsSync(dir)) {
    console.log(`❌❌❌ 目录不存在: ${dir}`)
    return
  }
  let dirs = fs.readdirSync(dir)
  dirs.forEach((item) => {
    let cur = path.join(dir, item)
    if (fs.statSync(cur).isDirectory()) {
      walkDir(cur, item)
    }
  })
}

const list = []
const importList = []
const walkDir = (dir, item) => {
  if (!fs.existsSync(dir)) {
    console.log(`❌❌❌ 目录不存在: ${dir}`)
    return
  }
  let files = fs.readdirSync(dir)
  let name = files.find((file) => {
    return !/\./.test(file)
  })
  let fileList = files.filter((file) => {
    return /\.svg$/.test(file)
  })
  let itemList = []
  fileList.forEach((file) => {
    let fileName = item + '_' + file.replace(/\.svg$/, '').replaceAll('-', '')
    importList.push(`import ${fileName} from '../../../assets/mind-map/svg/${item}/${file}'`)
    itemList.push({
      url: fileName,
      width: 28,
      height: 28,
    })
  })
  list.push({
    name,
    list: itemList,
  })
  const content = `
// 该文件请运行npm run createNodeImageList命令自动生成
${importList.join('\n')}
export default ${JSON.stringify(list, null, 2).replace(/(url":\s*)"([^"]+)"(,)/g, '$1$2$3')}
`
  fs.writeFileSync(targetDest, content)
}

run(fileDest)
console.log('✅✅✅ 运行成功')
