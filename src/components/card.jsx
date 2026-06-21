import React from 'react'
import { Bookmark } from 'lucide-react'

function Card(props) {
    return (
        
            <div className='card'>
                <div className='top'>
                    <img src={props.brandLogo} alt="" />
                    <button>Save <Bookmark size={14} /></button>
                </div>
                <div className='centre'>
                    <h3>{props.company} <span>{props.datePosted}</span></h3>
                    <h2>{props.post}</h2>
                    <div className='tag'>
                        <h4>{props.tag1}</h4>
                        <h4>{props.tag2}</h4>
                    </div>
                </div>
                <div className='bottom'>
                    <div>
                        <h4>{props.pay}</h4>
                        <p>{props.location}</p>
                    </div>
                    <button>Apply Now</button>
                </div>
            </div>
        


    )
}

export default Card