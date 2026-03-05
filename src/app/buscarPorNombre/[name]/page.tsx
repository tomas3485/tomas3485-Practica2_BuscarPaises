'use client'

import { countriesByName } from "@/api/country"
import { Pais } from "@/types"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

const buscarPorNombre = ()=>{
    const { name }: { name: string } = useParams();
    const [pais,setPais]=useState<Pais|null>(null)

    useEffect(()=>{
            countriesByName(name).then((res)=>{
                setPais(res?.data[0])
            })
    },[name])

    if(!pais) return <p>cargando...</p>

    const idiomas = pais.languages ? Object.values(pais.languages) : [];

    return (
        <div className="infoPais">
            <h1>{pais.name.official}</h1>
            
            {pais.flags?.png && (
                <img src={pais.flags.png}/>
                )}
            <p>Capital:{pais.capital}</p>
            <p>Region: {pais.region}</p>
            <p>Poblacion: {pais.population}</p>
            
            {idiomas.length > 0 && (
            <p>Idiomas: {idiomas.join(", ")}</p>
            )}

             <Link href="/">Volver a la pagina principal</Link>


        </div>
    )
}

export default buscarPorNombre;