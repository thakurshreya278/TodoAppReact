import React from 'react'

export const Profile = () =>{
  return (
   <div>
     <ProfileCard
     name = "Alice"
     age={30}
     greeting={
      <div>
        <strong>Hi Alice , have a wonderful day!</strong>
      </div>
     }
    >
    <p>Hobbies : Writing , Travelling</p>
    <button>Contact</button>
    </ProfileCard>
    <ProfileCard
    name = "Bob"
    age={15}
    greeting={
     <div>
       <strong>Hello Bob , Keep Up doing Great Work!</strong>
     </div>}>
     <p>Hobbies : Gaming ,Cooking</p>
    <button>Contact</button>
    </ProfileCard>
   </div>
  )
}

function ProfileCard({name , age ,greeting , children})
{
  //const {name , age ,greeting , children} = props;
  return(
    <>
    <h2>Name:{name}</h2>
    <p>age:{age}</p>
    <p>{greeting}</p>
     <div>{children}</div>
         </>
  )
}
export default ProfileCard;