// 页面跳转：go('detail', 'chanxiu') → #/detail/chanxiu
export const go = (name, param) => {
  location.hash = `/${name}${param ? '/' + param : ''}`
}
export const back = () => history.back()
