export const Practice = () =>
{
    const students =[]
    const age = 19;
    return(
        <>
        <h1>Queen Of Tears</h1>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
        Magni optio fugiat exercitationem. Officiis voluptate in id quae incidunt 
        harum consequuntur eligendi perspiciatis, ipsum velit pariatur nam, 
        sapiente odio, et eius!</p>
        <button>{age>=18 ? "Watch Now!!":"Not available"}</button>
        <h1>{students.length && (students.length == 1 ? "Genere" : "Ficction Movie")}</h1>
        </>
    )
}