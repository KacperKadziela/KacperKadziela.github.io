import {Resource,ResourceRow} from "../components/Resources"
import style from "../styles/Resources.module.css"
export default function Resources(){
    return(
        <div className={style.wrapper}>
        <Resource title="Procesor">
            <ResourceRow name="Taktowanie" value="NULL"/>
            <ResourceRow name="Ilość rdzeni" value="NULL"/>
            <ResourceRow name="Ilość wątków" value="NULL"/>
            <ResourceRow name="Wykorzystanie(%)" value="NULL"/>
            <ResourceRow name="Max wykorzystanie(%)" value="NULL"/>
        </Resource>
        <Resource title="Pamięć">
            <ResourceRow name="Taktowanie" value="NULL"/>
            <ResourceRow name="Ilość pamięci" value="NULL"/>
            <ResourceRow name="Typ pamięci" value="NULL"/>
            <ResourceRow name="Wykorzystanie(%)" value="NULL"/>
            <ResourceRow name="Max wykorzystanie(%)" value="NULL"/>
        </Resource>
        <Resource title="Dysk">
            <ResourceRow name="Prędkość odczytu" value="NULL"/>
            <ResourceRow name="Prędkość zapisu" value="NULL"/>
            <ResourceRow name="Ilość miejsca" value="NULL"/>
            <ResourceRow name="Wykorzystanie(%)" value="NULL"/>
            <ResourceRow name="Max wykorzystanie(%)" value="NULL"/>
        </Resource>
        </div>
    )
}