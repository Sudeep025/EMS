import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
    return ( 
        <div id='tasklist' className='h-[55%] overflow-x-auto flex items-start justify-start gap-6 flex-nowrap w-full py-5 mt-10 scrollbar-hide'>
            {data.tasks.map((elem, idx) => {
                const commonProps = {
                    data: elem,
                    taskIndex: idx,
                    employeeId: data.id
                }

                if(elem.active){
                    return <AcceptTask key={idx} {...commonProps} />
                }
                if(elem.newTask){
                    return <NewTask key={idx} {...commonProps} />
                }
                if(elem.completed){
                    return <CompleteTask key={idx} {...commonProps} />
                }
                if(elem.failed){
                    return <FailedTask key={idx} {...commonProps} />
                }
                return null
            })}
            
            {data.tasks.length === 0 && (
                <div className='flex items-center justify-center w-full h-full'>
                    <div className='text-center text-gray-400'>
                        <svg className='w-16 h-16 mx-auto mb-4 opacity-50' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <p className='text-lg font-medium'>No tasks assigned</p>
                        <p className='text-sm'>You don't have any tasks at the moment.</p>
                    </div>
                </div>
            )}
        </div>
     )
}

export default TaskList 