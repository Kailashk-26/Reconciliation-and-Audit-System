export default function DiffCell({value,diff}){
 return(
  <td style={{background:diff?.includes("amount")?"pink":"transparent"}}>
    {value}
  </td>
 );
}
