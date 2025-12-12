export default async function page({ params }) {
    const { empresa } = await params

    return <h1>{empresa}</h1>
  }