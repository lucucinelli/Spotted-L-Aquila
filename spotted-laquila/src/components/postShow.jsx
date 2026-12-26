import {
  AcademicCapIcon,
  BookmarkIcon,
  ChatBubbleLeftIcon,
  HeartIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'

import { useState } from 'react'
import Button from './Button'

function PostShow({ post }) {
    const [showDetail, setShowDetail] = useState(false)

    return (
        <div>
            <h1 className="text-lg font-semibold">post.title</h1>
            <p className="text-sm text-gray-500">post.content</p>
            <p className="text-sm text-gray-500">post.date</p>
            <p className="text-sm text-gray-500">post.category</p>
            <img src={'https://picsum.photos/seed/14/300/200'} alt={"prova"} className="w-full h-auto mt-2" />
        </div>
    )
}

export default PostShow
