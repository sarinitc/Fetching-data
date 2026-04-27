import HeaderComponent from '../../components/HeaderComponent'


const layout = ({children}) => {
  return (
    <>
    <HeaderComponent/>
    <div>{children}</div>
    </>
  )
}

export default layout