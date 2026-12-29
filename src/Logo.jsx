// Brand logos from the gilbarbara/logos set (CC0), line icons from Lucide (ISC). One file per name in src/logos.
const files = import.meta.glob('./logos/*.svg', { eager: true, query: '?url', import: 'default' })

export default function Logo({ name }) {
  return <img className={'logo ' + name} src={files[`./logos/${name}.svg`]} alt="" />
}
