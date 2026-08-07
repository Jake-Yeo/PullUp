import { useEffect } from 'react'
import { useSelector } from 'react-redux'

import { useUserPullups } from '../hooks/useUserPullups.js'
import { getFriends } from '../redux/friend/friendActions.js'
import { getSocialCircles } from '../redux/socialcircle/socialCircleActions.js'

import Circle from '../components/circle/Circle'
import CreateCircleButton from '../components/circle/CreateCircleButton'
import CreatePullupButton from '../components/createPullup/CreatePullupButton'
import FriendCard from '../components/friend/FriendCard'
import PullupList from '../components/pullup/PullupList'
import Sidebar from '../components/layout/Sidebar'

import './DashboardPage.css'
import '../components/Button.css'
import SharedAlbum from '../components/album/SharedAlbumView'
import { type Pullup } from "../components/pullup/types"
import { useModal } from '../components/modal/ModalContext.js'

function DashboardPage() {
  const { _id: userId, friends, socialCircles: circles } = useSelector(
    (state: any) => state.user.currentUser,
  )

  const { openModal } = useModal()


  const { upcoming, hosted, loading, error } = useUserPullups(userId)

  useEffect(() => {
    if (!userId) return
    getFriends(userId)
    getSocialCircles(userId)
  }, [userId])

  const getUniquePullups = () => {
    const pullupIds: Set<string> = new Set();
    const uniquePullups: Pullup[] = [];

    [...upcoming, ...hosted].forEach((pullup: Pullup) => {
      if (pullupIds.has(pullup.id)) return;
      pullupIds.add(pullup.id);
      uniquePullups.push(pullup)
    });

    return uniquePullups;
  }


  return (
    <>
      <div className="pageLayout">
        <Sidebar />

        <main className="bodyLayout">
          <div className='grid-container'>

            <div className='box' style={{ gridArea: 'box-1' }}>
              <div className='header'>
                <h1>Upcoming Pullups</h1>
                <CreatePullupButton label="Create" />
              </div>

              <PullupList
                pullups={upcoming}
                loading={loading}
                error={error}
                emptyMessage="No upcoming pullups"
                userId={userId}
                className="pullupResults"
              />
            </div>

            <SharedAlbum pullups={getUniquePullups()} />

            <div className='box vertScroll' style={{ gridArea: 'box-3' }}>
              <h1>Friends</h1>
              <div className="friendsDashboardHeader">
                <h2>My Circles</h2>
                <CreateCircleButton label="Create" isDisabled={friends.length < 2} />
              </div>
              <div className="circlesContainerDashboard">
                {circles.length === 0 ?
                  <p className="emptyMsg">No circles yet</p>
                  :
                  circles.map((circle: any) => (
                    <Circle
                      key={circle._id}
                      id={circle._id}
                      name={circle.name}
                    />
                  ))}
              </div>
              <h2>My Friends</h2>
              <div className="friendsContainerDashboard">
                <div className="friendsGridDashboard">
                  {friends.length === 0 ?
                    <p className="emptyMsg">No friends yet</p>
                    :
                    friends.map((friend: any) => (
                      <FriendCard
                        key={friend._id}
                        name={friend.name}
                        onClick={() => openModal("manageFriend", {
                          friendId: friend._id,
                          friendName: friend.name,
                          friendUsername: friend.username
                        })}
                      />
                    ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default DashboardPage