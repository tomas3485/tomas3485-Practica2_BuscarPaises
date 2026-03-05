import { Pais } from "../types"
import Link from "next/link"

export const CountryCard = ({ pais }: { pais: Pais }) => {
  return (
    <Link href={`/buscarPorNombre/${pais.name.common}`}>
      <div>
        {pais.flags?.png && (
          <img src={pais.flags.png} />
        )}
        <div>{pais.name.common}</div>
      </div>
    </Link>
  )
}