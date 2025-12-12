
export const verificaDadosObjeto = (obj) => Object.keys(obj).length > 0 && Object.values(obj).every(value => value !== null && value !== undefined)

export const separaIniciais = (nome) => {
  const nomeSeparado = nome?.split(' ')
  const iniciaisNome = nomeSeparado
    ?.filter(Boolean) // ignora strings vazias, tipo "  "
    .map((n) => n.charAt(0).toUpperCase())
    .slice(0, 2) // pega só as duas primeiras iniciais
    .join('')

  return iniciaisNome
}

export const transformaDataArray = (dataArray) => {
  const mesesAbreviados = [
    "JAN", "FEV", "MAR", "ABR", "MAI", "JUN",
    "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"
  ]
  const mesesCompletos = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ]

  const formatar = (dataStr) => {
    const d = new Date(dataStr);
    const dia = String(d.getUTCDate()).padStart(2, '0');
    const mes = d.getUTCMonth();
    const ano = d.getUTCFullYear();
    const hora = String(d.getUTCHours()).padStart(2, '0');
    const minutos = String(d.getUTCMinutes()).padStart(2, '0');

    return {
      data_completa: `${dia} de ${mesesCompletos[mes]}, ${ano}`,
      data_abreviada: `${dia} ${mesesAbreviados[mes]}`,
      data_num: `${dia}-${String(mes + 1).padStart(2, '0')}-${ano}`,
      horario: `${hora}:${minutos}`,
      data_com_hora: `${dia}/${String(mes + 1).padStart(2, '0')}/${ano} ${hora}:${minutos}`
    };
  };

  const dates = {
    dataBilhete: [],
    dataInicioEvento: [],
    dataFimEvento: []
  };

  dataArray.forEach(item => {
    dates.dataBilhete.push(formatar(item.data_criacao));
    dates.dataInicioEvento.push(formatar(item.fk_id_ingresso.fk_id_evento.data_inicio));
    dates.dataFimEvento.push(formatar(item.fk_id_ingresso.fk_id_evento.data_fim));
  });

  console.log(dates)

  return dates
}



export const transformaData = (data) => {
  const mesesAbreviados = [
    "JAN", "FEV", "MAR", "ABR", "MAI", "JUN",
    "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"
  ]
  const mesesCompletos = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ]
  const d = new Date(data)
  const dia = d.getUTCDate()
  const mes = d.getUTCMonth()
  const ano = d.getFullYear()

  return {
    data_completa: `${dia} de ${mesesCompletos[mes]} de ${ano}`,
    data_abreviada: `${dia} ${mesesAbreviados[mes]}`,
    data_num: `${dia}-${mes}-${ano}`
  }
}


export const adaptarRelacionamentosPrisma = (data) => {
  const payload = { ...data }
  console.log(Object.keys(data))

  Object.keys(data).forEach((chave) => {
    if (chave.startsWith('fk_id_')) {
      const nomeModelo = chave.replace('fk_id_', '')
      const idReferencia = data[chave]

      payload[nomeModelo] = {
        connect: { [`id_${nomeModelo}`]: idReferencia }
      }

      delete payload[chave]
    }
  })

  console.log(payload)
  return payload
}


export function formatarDataBR(date) {
  const d = new Date(date)
  const dia = String(d.getDate()).padStart(2, "0");
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const ano = d.getFullYear();
  return `${dia}/${mes}/${ano}`;
}