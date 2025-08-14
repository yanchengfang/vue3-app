const IN_BASE_64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

// 获取随机Token
export const getRandomToken = (num) => {           
  const strArr = IN_BASE_64.split('')
  const newArr = []
  for (let i = 0; i < num; i++) {
    const index = Math.floor(Math.random() *64)
    newArr.push(strArr[index])
  }
  return newArr.join('')
}

// 获取当前时间
export const getTimeString = () => {
  let timer = new Date().toLocaleString();
  // timer = timer.replaceAll('/','-')
  timer = timer.split('/').join('.')
  return timer
}