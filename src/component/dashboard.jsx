import { useEffect, useState } from "react";
import { useAuth } from "../store/loginContext";
import { db } from "../firesetup/firebase";
import {
  doc,
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";

import ProfileCard from "./profile-card";
import ProgressBar from "./progress-bar";
import LessonCard from "./lesson-card";
import FinalProjectSection from "./final-project-ec";
import DailySubmissions from "./daily-submission";
import CertificateDownload from "./certificate";


const TOTAL_DAYS = 21;

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [lesson, setLesson] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingLesson, setLoadingLesson] = useState(true);

  useEffect(() => {
    if (!currentUser) return;

    const fetchProfile = async () => {
      try {
        const snap = await getDoc(doc(db, "users", currentUser.uid));
        if (snap.exists()) setProfile(snap.data());
        else setProfile(null);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setProfile(null);
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchProfile();
  }, [currentUser]);

  useEffect(() => {
    if (!profile) return;

    const fetchLesson = async () => {
      setLoadingLesson(true);
      try {
        const currentDay = profile.progressDay + 1;
        const q = query(
          collection(db, "lessons"),
          where("dayNumber", "==", currentDay)
        );
        const snap = await getDocs(q);
        if (!snap.empty) setLesson(snap.docs[0].data());
        else setLesson(null);
      } catch (err) {
        console.error("Lesson fetch error:", err);
      } finally {
        setLoadingLesson(false);
      }
    };

    fetchLesson();
  }, [profile?.progressDay]);

  const markLessonComplete = async () => {
    if (!profile || profile.progressDay >= TOTAL_DAYS) return;

    try {
      const ref = doc(db, "users", currentUser.uid);
      await updateDoc(ref, { progressDay: profile.progressDay + 1 });
      setProfile((prev) => ({ ...prev, progressDay: prev.progressDay + 1 }));
      setLesson(null);
    } catch (err) {
      console.error("Error updating progress:", err);
    }
  };

  if (loadingProfile)
    return <p className="text-center mt-20">Loading profile...</p>;

  return (
    <div className=" mx-auto mt-10 p-6 space-y-6">
      <div className="flex  w-full justify-between items-center bg-blue-500 text-white -mb-2 rounded">
        <span className="flex items-center space-x-2  py-2 px-1 rounded">
          <span>Welcome,</span>
          <h1 className="font-bold">{profile?.name +"!" || "User"}</h1>
        </span>
        <button
          onClick={logout}
          className="px-3 py-1 bg-blue-300 text-white rounded"
        >
          Logout
        </button>
      </div>

      <ProfileCard profile={profile} />
      <ProgressBar progress={profile.progressDay} total={TOTAL_DAYS} />

      {loadingLesson ? (
        <p className="text-gray-500 text-center">Loading lesson...</p>
      ) : lesson ? (
        <LessonCard
          lesson={lesson}
          onComplete={markLessonComplete}
          completed={false}
        />
      ) : (
        <p className="text-center text-gray-500">All lessons completed!</p>
      )}

      <DailySubmissions dayNumber={profile.progressDay + 1} />

      <FinalProjectSection
        currentUser={currentUser}
        progressDay={profile.progressDay}
        totalDays={TOTAL_DAYS}
      />
      <CertificateDownload currentUser={currentUser}/>
    </div>
  );
};

export default Dashboard;
