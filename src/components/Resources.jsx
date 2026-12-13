import style from "../styles/Resources.module.css"

export function ResourceRow({name,value}){
  return(
    <tr>
      <td className={style.table}><b>{name}:</b></td>
      <td className={style.table}>{value}</td>
    </tr>
  )
}

export function Resource({title,children}){
  return(
    <div className={style.card}>
      <div className={style.header}>{title}</div>
      <table className={style.table}>
        <tbody>
        {children}
        </tbody>
      </table>
    </div>
  )
}