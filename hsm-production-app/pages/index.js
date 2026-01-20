import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { supabase } from '../lib/supabase';

export default function HSMProductionApp() {
  const [currentUser, setCurrentUser] = useState(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('today');
  const [loading, setLoading] = useState(false);
  const [todaysUpdates, setTodaysUpdates] = useState([]);

  // All users/roles
  const users = [
    { id: 'director', name: 'Jaime Tintor', role: 'Director', icon: '🎬', access: 'full' },
    { id: 'producer', name: 'Jenny Luo', role: 'Associate Producer', icon: '📊', access: 'full' },
    { id: 'sm-estelle', name: 'Estelle Ignacio', role: 'Stage Manager', icon: '📋', access: 'sm' },
    { id: 'sm-isabelle', name: 'Isabelle Angeles', role: 'Stage Manager', icon: '📋', access: 'sm' },
    { id: 'td-justin', name: 'Justin Maloney', role: 'TD - Lights & Sound', icon: '💡', access: 'lights-sound' },
    { id: 'td-ria', name: 'Ria Hernandez', role: 'TD - Set & Props', icon: '🔧', access: 'set-props' },
    { id: 'md-vanessa', name: 'Vanessa', role: 'Student Music Director', icon: '🎵', access: 'music' },
    { id: 'md-genevieve', name: 'Genevieve', role: 'Student Music Director', icon: '🎵', access: 'music' },
    { id: 'costumes-olivia', name: 'Olivia Rivera', role: 'Costume Designer', icon: '👗', access: 'costumes' },
    { id: 'sd-nayeli', name: 'Nayeli Escobar', role: 'Student Director', icon: '🎭', access: 'student-director' },
    { id: 'sd-sophia', name: 'Sophia Esparza', role: 'Student Director', icon: '🎭', access: 'student-director' },
    { id: 'choreo-samantha', name: 'Samantha Chavez', role: 'Student Choreographer', icon: '💃', access: 'choreo' },
  ];

  // Full cast list
  const cast = [
    { id: 1, name: 'Josiah Marchen', character: 'Troy Bolton', track: 'Lead' },
    { id: 2, name: 'Kayla Huizar', character: 'Gabriella Montez', track: 'Lead' },
    { id: 3, name: 'Leah Ines', character: 'Sharpay Evans', track: 'Lead' },
    { id: 4, name: 'Nathan Tan', character: 'Ryan Evans', track: 'Thespians' },
    { id: 5, name: 'Brandon Perez', character: 'Chad Danforth', track: 'Jocks' },
    { id: 6, name: 'Destiny Garcia', character: 'Taylor', track: 'Brainiacs' },
    { id: 7, name: 'Brielle Pangan', character: 'Kelsi Nielsen', track: 'Thespians' },
    { id: 8, name: 'Daniel Torres', character: 'Zeke', track: 'Jocks' },
    { id: 9, name: 'Ziana Zalez', character: 'Martha Cox', track: 'Brainiacs' },
    { id: 10, name: 'Lilian Kang', character: 'Ms. Darbus', track: 'Faculty' },
    { id: 11, name: 'Tristan Zaw', character: 'Coach Bolton', track: 'Jocks' },
    { id: 12, name: 'Aiden Quitevis', character: 'Jack Scott', track: 'Lead' },
    { id: 13, name: 'Kinidi Townes', character: 'Jackie Scott', track: 'Thespians' },
    { id: 14, name: 'Brooke Iasparro', character: 'Ms. Tenny', track: 'Thespians' },
    { id: 15, name: 'Oliver Munoz', character: 'Ripper', track: 'Skaters' },
    { id: 16, name: 'Sophie Colby', character: 'Mongo', track: 'Skaters' },
    { id: 17, name: 'Izzy Gonzalez', character: 'Moderator', track: 'Thespians' },
    { id: 18, name: 'Karissa Guzman', character: 'Cyndra', track: 'Thespians' },
    { id: 19, name: 'Luna Maciel', character: 'Susan', track: 'Thespians', understudy: 'Martha Cox' },
    { id: 20, name: 'Jacob Medina', character: 'Alan', track: 'Jocks' },
    { id: 21, name: 'Joevante Jacobs', character: 'Jock', track: 'Jocks', understudy: 'Chad & Troy' },
    { id: 22, name: 'Kirra Allen', character: 'Cheerleader', track: 'Pep Squad', understudy: 'Sharpay' },
    { id: 23, name: 'Madison Arteaga', character: 'Cheerleader', track: 'Pep Squad', understudy: 'Taylor' },
    { id: 24, name: 'Vanessa Lee', character: 'Cheerleader', track: 'Pep Squad', understudy: 'Gabriella' },
    { id: 25, name: 'Nicholas Tovmasyan', character: 'Jock', track: 'Jocks', understudy: 'Ryan' },
    { id: 26, name: 'Isaiah Bolden', character: 'Jock', track: 'Jocks', understudy: 'Coach Bolton' },
    { id: 27, name: 'Lauren Dalasong', character: 'Cheerleader', track: 'Pep Squad', understudy: 'Kelsi' },
    { id: 28, name: 'Roman Aguilar', character: 'Jock', track: 'Jocks', understudy: 'Zeke' },
    { id: 29, name: 'Josh Aquino', character: 'Jock', track: 'Jocks' },
    { id: 30, name: 'Ryleigh Romo', character: 'Jock', track: 'Jocks' },
    { id: 31, name: 'Kaitlyn Angeles', character: 'Brainiac', track: 'Brainiacs' },
    { id: 32, name: 'Andrea Bedolla', character: 'Brainiac', track: 'Brainiacs' },
    { id: 33, name: 'Kyleigh Cuisona', character: 'Kratnoff', track: 'Brainiacs' },
    { id: 34, name: 'Charlotte Gamage', character: 'Brainiac', track: 'Brainiacs' },
    { id: 35, name: 'Hana Kim', character: 'Brainiac', track: 'Brainiacs' },
    { id: 36, name: 'Axhyut Korisal', character: 'Brainiac', track: 'Brainiacs' },
    { id: 37, name: 'Emilia Ramirez', character: 'Brainiac', track: 'Brainiacs' },
    { id: 38, name: 'Sydney Lyu', character: 'Cathy', track: 'Brainiacs' },
    { id: 39, name: 'Brooklyn Arteaga', character: 'Jamie', track: 'Thespians' },
    { id: 40, name: 'Gaby Ladrido', character: 'Thespian', track: 'Thespians' },
    { id: 41, name: 'Kyra Lau', character: 'Thespian', track: 'Thespians' },
    { id: 42, name: 'Amber Lin', character: 'Thespian', track: 'Thespians' },
    { id: 43, name: 'Ava Benigno', character: 'Cheerleader', track: 'Pep Squad' },
    { id: 44, name: 'Maddy Lubangco', character: 'Cheerleader', track: 'Pep Squad' },
    { id: 45, name: 'Sam Bunaguen', character: 'Skater', track: 'Skaters' },
    { id: 46, name: 'Ava Fleener', character: 'Skater', track: 'Skaters' },
    { id: 47, name: 'Allison Salcido', character: 'Skater', track: 'Skaters' },
  ];

  // Key dates
  const keyDates = {
    offBookDeadline: 'Wed, Feb 26',
    lastNewChoreo: 'Fri, Feb 21',
    sitzprobe: 'Mon, March 3',
    stumbleThrough1: 'Sat, Feb 28 (3-6pm)',
    setBuildStumble: 'Sat, March 7 (8am-4pm)',
    act1Run: 'Thu, March 12',
    act2Run: 'Fri, March 13',
    cueToCue: 'Sat, March 14 (8am-5pm)',
    dressRehearsal1: 'Mon, March 16',
    dressRehearsal2: 'Tue, March 17',
    openingNight: 'Wed, March 18 (7pm)',
    show2: 'Thu, March 19 (7pm)',
    show3: 'Fri, March 20 (7pm)',
    understudyShowcase: 'Sat, March 21 (2pm)',
    closingNight: 'Sat, March 21 (7pm)',
  };

  // Scenes
  const [scenes] = useState([
    { id: 1, name: '1 - Wildcat Cheer', act: 1, type: 'music/choreo' },
    { id: 2, name: '2 - Start of Something New', act: 1, type: 'music' },
    { id: 3, name: '3 - Jack Scott', act: 1, type: 'scene' },
    { id: 4, name: '4 - Darbus', act: 1, type: 'scene' },
    { id: 5, name: '5/6 - Principals short', act: 1, type: 'scene' },
    { id: 6, name: '7 - Jack Scott', act: 1, type: 'scene' },
    { id: 7, name: '8 - Troy/Gabriella/Sharpay (LONG)', act: 1, type: 'scene' },
    { id: 8, name: '9 - Jack Scott', act: 1, type: 'scene' },
    { id: 9, name: '10/11 - Get\'cha Head in the Game', act: 1, type: 'music/choreo' },
    { id: 10, name: '12/13 - Tenny scene', act: 1, type: 'scene' },
    { id: 11, name: '14 - Ryan/Sharpay', act: 1, type: 'scene' },
    { id: 12, name: '15 - Jack Scott', act: 1, type: 'scene' },
    { id: 13, name: '16 - Long scene (LONG)', act: 1, type: 'scene' },
    { id: 14, name: '17 - Jack Scott', act: 1, type: 'scene' },
    { id: 15, name: '18 - Bop to the Top', act: 1, type: 'music/choreo' },
    { id: 16, name: '19 - WIBFL (Sharpay/Ryan)', act: 1, type: 'music' },
    { id: 17, name: '20 - Audition scene', act: 1, type: 'scene' },
    { id: 18, name: '21 - WIBFL (Troy/Gabriella)', act: 1, type: 'music' },
    { id: 19, name: '22/23 - Status Quo', act: 1, type: 'music/choreo' },
    { id: 20, name: '24 - Jack Scott', act: 2, type: 'scene' },
    { id: 21, name: '25 - Troy/Gabriella (LONG)', act: 2, type: 'scene' },
    { id: 22, name: '26 - I Can\'t Take My Eyes Off', act: 2, type: 'music' },
    { id: 23, name: '27 - Zeke/Sharpay', act: 2, type: 'scene' },
    { id: 24, name: '28 - Brainiacs scene', act: 2, type: 'scene' },
    { id: 25, name: '29 - Cheerleaders', act: 2, type: 'choreo' },
    { id: 26, name: '29A - Long scene (LONG)', act: 2, type: 'scene' },
    { id: 27, name: '30 - Counting on You', act: 2, type: 'music/choreo' },
    { id: 28, name: '31 - Principals scene', act: 2, type: 'scene' },
    { id: 29, name: '32 - When There Was Me', act: 2, type: 'music/choreo' },
    { id: 30, name: '33 - Sharpay/Ryan/Troy', act: 2, type: 'scene' },
    { id: 31, name: '34/35 - Kelsi scene', act: 2, type: 'scene' },
    { id: 32, name: '36 - Start Reprise', act: 2, type: 'music' },
    { id: 33, name: '37 - Principals scene', act: 2, type: 'scene' },
    { id: 34, name: '38 - Jack Scott', act: 2, type: 'scene' },
    { id: 35, name: '39 - Big scene', act: 2, type: 'scene' },
    { id: 36, name: '40 - We\'re All In This', act: 2, type: 'music/choreo' },
    { id: 37, name: '41 - Moderator scene', act: 2, type: 'scene' },
    { id: 38, name: '42 - Bop Reprise', act: 2, type: 'music/choreo' },
    { id: 39, name: '43 - Jack Scott/Chad/Troy', act: 2, type: 'scene' },
    { id: 40, name: '44-46 - All Principals', act: 2, type: 'scene' },
    { id: 41, name: '47 - Breaking Free', act: 2, type: 'music' },
    { id: 42, name: '48-50 - Finale', act: 2, type: 'music/choreo' },
  ]);

  // Songs
  const [songs] = useState([
    { id: 1, name: 'Wildcat Cheer', cast: 'Full Company', priority: false },
    { id: 2, name: 'Start of Something New', cast: 'Troy, Gabriella', priority: false },
    { id: 3, name: "Get'cha Head in the Game", cast: 'Troy + Jocks', priority: false },
    { id: 4, name: "What I've Been Looking For", cast: 'Sharpay, Ryan', priority: true },
    { id: 5, name: 'Bop to the Top', cast: 'Sharpay, Ryan', priority: false },
    { id: 6, name: 'Stick to the Status Quo', cast: 'Full Company', priority: true },
    { id: 7, name: "I Can't Take My Eyes Off", cast: 'Gabriella', priority: false },
    { id: 8, name: 'Counting on You', cast: 'Brainiacs', priority: false },
    { id: 9, name: 'When There Was Me and You', cast: 'Gabriella', priority: false },
    { id: 10, name: 'WIBFL (Reprise)', cast: 'Troy, Gabriella', priority: true },
    { id: 11, name: 'Breaking Free', cast: 'Troy, Gabriella, Company', priority: true },
    { id: 12, name: "We're All in This Together", cast: 'Full Company', priority: true },
  ]);

  // Props
  const [props] = useState([
    { id: 1, name: 'Basketballs (x3)' },
    { id: 2, name: 'Cell phones (x6)' },
    { id: 3, name: 'Karaoke microphone' },
    { id: 4, name: 'Science decathlon equipment' },
    { id: 5, name: 'Piano/keyboard (Kelsi)' },
    { id: 6, name: 'Baking supplies (Zeke)' },
    { id: 7, name: 'Cafeteria trays' },
    { id: 8, name: 'Cake for Status Quo' },
    { id: 9, name: 'Clipboards' },
    { id: 10, name: 'Megaphone' },
    { id: 11, name: 'Pompoms' },
    { id: 12, name: 'Skateboards' },
  ]);

  // Set pieces
  const [setPieces] = useState([
    { id: 1, name: 'Lockers (rolling)' },
    { id: 2, name: 'Bleachers' },
    { id: 3, name: 'Basketball hoop' },
    { id: 4, name: 'Cafeteria tables' },
    { id: 5, name: 'Rooftop garden set' },
    { id: 6, name: 'Ski lodge backdrop' },
    { id: 7, name: 'School banners' },
    { id: 8, name: 'Auditorium set' },
    { id: 9, name: 'Classroom desks' },
  ]);

  // Costumes
  const [costumes] = useState([
    { id: 1, name: 'Wildcats jerseys (Jocks)' },
    { id: 2, name: 'Cheerleader uniforms' },
    { id: 3, name: 'Sharpay - Pink outfit' },
    { id: 4, name: 'Sharpay - Audition' },
    { id: 5, name: 'Sharpay - Bop to Top' },
    { id: 6, name: 'Ryan outfits' },
    { id: 7, name: 'Lab coats (Brainiacs)' },
    { id: 8, name: 'Ski lodge wear' },
    { id: 9, name: 'Troy - Basketball' },
    { id: 10, name: 'Troy - Casual' },
    { id: 11, name: 'Gabriella looks' },
    { id: 12, name: 'Ms. Darbus' },
    { id: 13, name: 'Coach Bolton' },
    { id: 14, name: 'Thespians looks' },
    { id: 15, name: 'Skaters looks' },
    { id: 16, name: 'Finale costumes' },
  ]);

  // Tech items
  const [techItems] = useState([
    { id: 1, name: 'Light plot complete' },
    { id: 2, name: 'Cue list written' },
    { id: 3, name: 'Spot cues assigned' },
    { id: 4, name: 'Gels/colors set' },
    { id: 5, name: 'Mic assignments (leads)' },
    { id: 6, name: 'Mic assignments (ensemble)' },
    { id: 7, name: 'Sound cue list' },
    { id: 8, name: 'Music tracks ready' },
    { id: 9, name: 'Mic check complete' },
    { id: 10, name: 'Speakers placed' },
  ]);

  // Form states
  const [attendance, setAttendance] = useState({ absent: [], late: [] });
  const [notes, setNotes] = useState('');
  const [workedOn, setWorkedOn] = useState('');
  const [stillNeeded, setStillNeeded] = useState('');
  const [itemStatuses, setItemStatuses] = useState({});

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  const todayISO = new Date().toISOString().split('T')[0];

  // Load item statuses from database
  useEffect(() => {
    loadItemStatuses();
  }, []);

  // Load today's updates when director views
  useEffect(() => {
    if (currentUser?.access === 'full') {
      loadTodaysUpdates();
    }
  }, [currentUser]);

  // Load existing update when user logs in
  useEffect(() => {
    if (currentUser && currentUser.access !== 'full') {
      loadExistingUpdate();
    }
  }, [currentUser]);

  const loadItemStatuses = async () => {
    try {
      const { data, error } = await supabase
        .from('item_statuses')
        .select('*');
      
      if (data) {
        const statuses = {};
        data.forEach(item => {
          if (item.status) {
            statuses[`${item.item_type}-${item.item_id}`] = item.status;
          }
          if (item.learned !== null) {
            statuses[`${item.item_type}-${item.item_id}`] = item.learned;
          }
        });
        setItemStatuses(statuses);
      }
    } catch (err) {
      console.error('Error loading statuses:', err);
    }
  };

  const loadTodaysUpdates = async () => {
    try {
      const { data, error } = await supabase
        .from('daily_updates')
        .select('*')
        .eq('date', todayISO)
        .order('created_at', { ascending: false });
      
      if (data) {
        setTodaysUpdates(data);
      }
    } catch (err) {
      console.error('Error loading updates:', err);
    }
  };

  const loadExistingUpdate = async () => {
    try {
      const { data, error } = await supabase
        .from('daily_updates')
        .select('*')
        .eq('date', todayISO)
        .eq('user_id', currentUser.id)
        .single();
      
      if (data) {
        setWorkedOn(data.worked_on || '');
        setNotes(data.notes || '');
        setStillNeeded(data.still_needed || '');
        setAttendance({
          absent: data.attendance_absent || [],
          late: data.attendance_late || []
        });
      }
    } catch (err) {
      // No existing update, that's fine
    }
  };

  const handleSave = async () => {
    setSaving(true);
    
    try {
      // Save daily update
      const { error: updateError } = await supabase
        .from('daily_updates')
        .upsert({
          date: todayISO,
          user_id: currentUser.id,
          user_name: currentUser.name,
          role: currentUser.role,
          worked_on: workedOn,
          notes: notes,
          still_needed: stillNeeded,
          attendance_absent: attendance.absent,
          attendance_late: attendance.late,
        }, {
          onConflict: 'date,user_id',
          ignoreDuplicates: false
        });

      // Save item statuses
      for (const [key, value] of Object.entries(itemStatuses)) {
        const [type, id] = key.split('-');
        const isBoolean = typeof value === 'boolean';
        
        await supabase
          .from('item_statuses')
          .upsert({
            item_type: type,
            item_id: parseInt(id),
            status: isBoolean ? null : value,
            learned: isBoolean ? value : null,
          }, {
            onConflict: 'item_type,item_id'
          });
      }

      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error('Error saving:', err);
      alert('Error saving. Please try again.');
    }
    
    setSaving(false);
  };

  const toggleAttendance = (name, type) => {
    setAttendance(prev => {
      const list = prev[type];
      if (list.includes(name)) {
        return { ...prev, [type]: list.filter(n => n !== name) };
      } else {
        return { ...prev, [type]: [...list, name] };
      }
    });
  };

  const getTrackColor = (track) => {
    const colors = {
      'Lead': 'bg-yellow-100 text-yellow-800',
      'Jocks': 'bg-red-100 text-red-800',
      'Brainiacs': 'bg-blue-100 text-blue-800',
      'Thespians': 'bg-purple-100 text-purple-800',
      'Pep Squad': 'bg-pink-100 text-pink-800',
      'Skaters': 'bg-green-100 text-green-800',
      'Faculty': 'bg-gray-100 text-gray-800',
    };
    return colors[track] || 'bg-gray-100 text-gray-800';
  };

  const StatusButton = ({ itemKey, currentStatus }) => {
    const status = itemStatuses[itemKey] || currentStatus || 'needed';
    const colors = {
      'needed': 'bg-red-100 text-red-700 border-red-300',
      'in-progress': 'bg-yellow-100 text-yellow-700 border-yellow-300',
      'ready': 'bg-green-100 text-green-700 border-green-300',
    };
    
    return (
      <select 
        value={status}
        onChange={(e) => setItemStatuses({...itemStatuses, [itemKey]: e.target.value})}
        className={`px-3 py-2 rounded-lg border-2 font-medium text-sm ${colors[status]}`}
      >
        <option value="needed">Need</option>
        <option value="in-progress">Working</option>
        <option value="ready">Done</option>
      </select>
    );
  };

  // Calculate stats
  const scenesBlocked = scenes.filter(s => itemStatuses[`scene-${s.id}`] === true).length;
  const vocalsComplete = songs.filter(s => itemStatuses[`vocals-${s.id}`] === true).length;
  const choreoComplete = songs.filter(s => itemStatuses[`choreo-${s.id}`] === true).length;
  const propsReady = props.filter(p => itemStatuses[`prop-${p.id}`] === 'ready').length;
  const costumesReady = costumes.filter(c => itemStatuses[`costume-${c.id}`] === 'ready').length;
  const setPiecesReady = setPieces.filter(s => itemStatuses[`set-${s.id}`] === 'ready').length;
  const techReady = techItems.filter(t => itemStatuses[`tech-${t.id}`] === 'ready').length;

  // === LOGIN SCREEN ===
  if (!currentUser) {
    return (
      <>
        <Head>
          <title>HSM Production</title>
          <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
          <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><text y='32' font-size='32'>🏀</text></svg>" />
        </Head>
        <div className="min-h-screen bg-gradient-to-b from-red-600 to-red-800 p-4">
          <div className="max-w-md mx-auto pt-4">
            <div className="text-center text-white mb-4">
              <h1 className="text-2xl font-bold mb-1">🏀 HSM Production</h1>
              <p className="opacity-90 text-sm">Tap your name to check in</p>
            </div>
            
            <div className="space-y-2">
              {users.map(user => (
                <button
                  key={user.id}
                  onClick={() => setCurrentUser(user)}
                  className="w-full bg-white rounded-xl p-3 flex items-center gap-3 shadow-lg active:scale-98 transition-transform"
                >
                  <span className="text-2xl">{user.icon}</span>
                  <div className="text-left">
                    <p className="font-semibold text-gray-800">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.role}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 bg-white/10 rounded-xl p-3 text-white text-xs">
              <p className="font-semibold mb-1">📅 Key Dates</p>
              <p>Off-book: {keyDates.offBookDeadline}</p>
              <p>Opening: {keyDates.openingNight}</p>
            </div>
          </div>
        </div>
      </>
    );
  }

  // === HEADER ===
  const Header = ({ subtitle }) => (
    <div className="bg-red-600 text-white p-4 sticky top-0 z-10">
      <div className="flex justify-between items-center">
        <button onClick={() => setCurrentUser(null)} className="text-white/80 text-sm">← Back</button>
        <span className="text-sm font-medium">{today}</span>
      </div>
      <h1 className="text-xl font-bold mt-1">{currentUser.icon} {currentUser.name}</h1>
      {subtitle && <p className="text-sm opacity-80">{subtitle}</p>}
    </div>
  );

  // === SAVE BUTTON ===
  const SaveButton = () => (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t shadow-lg">
      <button
        onClick={handleSave}
        disabled={saving}
        className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
          saved ? 'bg-green-500 text-white' : 
          saving ? 'bg-gray-400 text-white' :
          'bg-red-600 text-white active:bg-red-700'
        }`}
      >
        {saved ? '✓ Saved!' : saving ? 'Saving...' : 'Save Update'}
      </button>
    </div>
  );

  // === STAGE MANAGER VIEW ===
  if (currentUser.access === 'sm') {
    return (
      <>
        <Head><title>SM - HSM</title></Head>
        <div className="min-h-screen bg-gray-100">
          <Header subtitle="Stage Manager" />
          <div className="p-4 space-y-4 max-w-lg mx-auto pb-24">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-sm">
              <p className="font-medium text-yellow-800">📌 Off-book deadline: {keyDates.offBookDeadline}</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">Who was ABSENT? ({attendance.absent.length})</h2>
              <div className="flex flex-wrap gap-1 max-h-40 overflow-y-auto">
                {cast.map(member => (
                  <button
                    key={member.id}
                    onClick={() => toggleAttendance(member.name, 'absent')}
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      attendance.absent.includes(member.name)
                        ? 'bg-red-500 text-white'
                        : getTrackColor(member.track)
                    }`}
                  >
                    {member.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">Who was LATE? ({attendance.late.length})</h2>
              <div className="flex flex-wrap gap-1 max-h-40 overflow-y-auto">
                {cast.filter(m => !attendance.absent.includes(m.name)).map(member => (
                  <button
                    key={member.id}
                    onClick={() => toggleAttendance(member.name, 'late')}
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      attendance.late.includes(member.name)
                        ? 'bg-yellow-500 text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {member.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">What did we work on?</h2>
              <textarea
                value={workedOn}
                onChange={(e) => setWorkedOn(e.target.value)}
                placeholder="Scenes, numbers, what we ran..."
                className="w-full p-3 border rounded-lg h-20 text-gray-700 text-sm"
              />
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">Notes</h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Issues, reminders, follow-ups..."
                className="w-full p-3 border rounded-lg h-20 text-gray-700 text-sm"
              />
            </div>
          </div>
          <SaveButton />
        </div>
      </>
    );
  }

  // === TD SET & PROPS VIEW ===
  if (currentUser.access === 'set-props') {
    return (
      <>
        <Head><title>TD Props - HSM</title></Head>
        <div className="min-h-screen bg-gray-100">
          <Header subtitle="TD - Set & Props" />
          <div className="p-4 space-y-4 max-w-lg mx-auto pb-24">
            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-3">Set Pieces</h2>
              <div className="space-y-3">
                {setPieces.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <span className="text-gray-700 text-sm flex-1">{item.name}</span>
                    <StatusButton itemKey={`set-${item.id}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-3">Props</h2>
              <div className="space-y-3">
                {props.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <span className="text-gray-700 text-sm flex-1">{item.name}</span>
                    <StatusButton itemKey={`prop-${item.id}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">What did crew work on?</h2>
              <textarea
                value={workedOn}
                onChange={(e) => setWorkedOn(e.target.value)}
                placeholder="Building, painting, gathering..."
                className="w-full p-3 border rounded-lg h-20 text-gray-700 text-sm"
              />
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">What do you still need?</h2>
              <textarea
                value={stillNeeded}
                onChange={(e) => setStillNeeded(e.target.value)}
                placeholder="Materials, help, time..."
                className="w-full p-3 border rounded-lg h-20 text-gray-700 text-sm"
              />
            </div>
          </div>
          <SaveButton />
        </div>
      </>
    );
  }

  // === TD LIGHTS & SOUND VIEW ===
  if (currentUser.access === 'lights-sound') {
    return (
      <>
        <Head><title>TD Tech - HSM</title></Head>
        <div className="min-h-screen bg-gray-100">
          <Header subtitle="TD - Lights & Sound" />
          <div className="p-4 space-y-4 max-w-lg mx-auto pb-24">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-sm">
              <p className="font-medium text-yellow-800">📌 Cue to Cue: {keyDates.cueToCue}</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-3">Lights & Sound Status</h2>
              <div className="space-y-3">
                {techItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <span className="text-gray-700 text-sm flex-1">{item.name}</span>
                    <StatusButton itemKey={`tech-${item.id}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">Notes / Issues</h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Equipment issues, needs..."
                className="w-full p-3 border rounded-lg h-20 text-gray-700 text-sm"
              />
            </div>
          </div>
          <SaveButton />
        </div>
      </>
    );
  }

  // === MUSIC DIRECTOR VIEW ===
  if (currentUser.access === 'music') {
    return (
      <>
        <Head><title>Music - HSM</title></Head>
        <div className="min-h-screen bg-gray-100">
          <Header subtitle="Student Music Director" />
          <div className="p-4 space-y-4 max-w-lg mx-auto pb-24">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-sm">
              <p className="font-medium text-yellow-800">📌 Priority: Status Quo → WAITT → Breaking Free → WAITT</p>
              <p className="text-yellow-700">Sitzprobe: {keyDates.sitzprobe}</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">Vocals Status ({vocalsComplete}/{songs.length})</h2>
              <div className="space-y-2">
                {songs.map(song => (
                  <button
                    key={song.id}
                    onClick={() => {
                      const key = `vocals-${song.id}`;
                      setItemStatuses({...itemStatuses, [key]: !itemStatuses[key]});
                    }}
                    className={`w-full flex justify-between items-center p-3 rounded-lg border-2 ${
                      itemStatuses[`vocals-${song.id}`]
                        ? 'bg-green-100 border-green-400'
                        : song.priority ? 'bg-yellow-50 border-yellow-300' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="text-left">
                      <p className="font-medium text-gray-800 text-sm">{song.priority && '⭐ '}{song.name}</p>
                      <p className="text-xs text-gray-500">{song.cast}</p>
                    </div>
                    <span className="text-xl">{itemStatuses[`vocals-${song.id}`] ? '✓' : '○'}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">What did you work on?</h2>
              <textarea
                value={workedOn}
                onChange={(e) => setWorkedOn(e.target.value)}
                placeholder="Songs, trouble spots, who needs help..."
                className="w-full p-3 border rounded-lg h-20 text-gray-700 text-sm"
              />
            </div>
          </div>
          <SaveButton />
        </div>
      </>
    );
  }

  // === CHOREOGRAPHER VIEW ===
  if (currentUser.access === 'choreo') {
    return (
      <>
        <Head><title>Choreo - HSM</title></Head>
        <div className="min-h-screen bg-gray-100">
          <Header subtitle="Student Choreographer" />
          <div className="p-4 space-y-4 max-w-lg mx-auto pb-24">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-sm">
              <p className="font-medium text-yellow-800">📌 Last new choreo: {keyDates.lastNewChoreo}</p>
              <p className="text-yellow-700">MPR: 3:30-5:00 PM only</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">Choreography Status ({choreoComplete}/{songs.length})</h2>
              <div className="space-y-2">
                {songs.map(song => (
                  <button
                    key={song.id}
                    onClick={() => {
                      const key = `choreo-${song.id}`;
                      setItemStatuses({...itemStatuses, [key]: !itemStatuses[key]});
                    }}
                    className={`w-full flex justify-between items-center p-3 rounded-lg border-2 ${
                      itemStatuses[`choreo-${song.id}`]
                        ? 'bg-purple-100 border-purple-400'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="text-left">
                      <p className="font-medium text-gray-800 text-sm">{song.name}</p>
                      <p className="text-xs text-gray-500">{song.cast}</p>
                    </div>
                    <span className="text-xl">{itemStatuses[`choreo-${song.id}`] ? '✓' : '○'}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">What did you work on?</h2>
              <textarea
                value={workedOn}
                onChange={(e) => setWorkedOn(e.target.value)}
                placeholder="Numbers, spacing, who needs work..."
                className="w-full p-3 border rounded-lg h-20 text-gray-700 text-sm"
              />
            </div>
          </div>
          <SaveButton />
        </div>
      </>
    );
  }

  // === COSTUME DESIGNER VIEW ===
  if (currentUser.access === 'costumes') {
    return (
      <>
        <Head><title>Costumes - HSM</title></Head>
        <div className="min-h-screen bg-gray-100">
          <Header subtitle="Costume Designer" />
          <div className="p-4 space-y-4 max-w-lg mx-auto pb-24">
            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-3">Costumes Status</h2>
              <div className="space-y-3">
                {costumes.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <span className="text-gray-700 text-sm flex-1">{item.name}</span>
                    <StatusButton itemKey={`costume-${item.id}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">Notes / Fitting Issues</h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Fitting notes, missing items..."
                className="w-full p-3 border rounded-lg h-20 text-gray-700 text-sm"
              />
            </div>
          </div>
          <SaveButton />
        </div>
      </>
    );
  }

  // === STUDENT DIRECTOR VIEW ===
  if (currentUser.access === 'student-director') {
    return (
      <>
        <Head><title>Director - HSM</title></Head>
        <div className="min-h-screen bg-gray-100">
          <Header subtitle="Student Director" />
          <div className="p-4 space-y-4 max-w-lg mx-auto pb-24">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-sm">
              <p className="font-medium text-yellow-800">📌 Run scenes Mon & Fri</p>
              <p className="text-yellow-700">Off-book: {keyDates.offBookDeadline}</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">Scenes Blocked ({scenesBlocked}/{scenes.length})</h2>
              <div className="space-y-1 max-h-72 overflow-y-auto">
                {scenes.map(scene => (
                  <button
                    key={scene.id}
                    onClick={() => {
                      const key = `scene-${scene.id}`;
                      setItemStatuses({...itemStatuses, [key]: !itemStatuses[key]});
                    }}
                    className={`w-full flex justify-between items-center p-2 rounded-lg border ${
                      itemStatuses[`scene-${scene.id}`]
                        ? 'bg-blue-100 border-blue-400'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <span className="text-gray-800 text-xs text-left flex-1">{scene.name}</span>
                    <span className="text-lg ml-2">{itemStatuses[`scene-${scene.id}`] ? '✓' : '○'}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow">
              <h2 className="font-semibold text-gray-800 mb-2">Performance Notes</h2>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Who's doing well, who needs work..."
                className="w-full p-3 border rounded-lg h-20 text-gray-700 text-sm"
              />
            </div>
          </div>
          <SaveButton />
        </div>
      </>
    );
  }

  // === DIRECTOR / PRODUCER VIEW ===
  if (currentUser.access === 'full') {
    return (
      <>
        <Head><title>HSM Dashboard</title></Head>
        <div className="min-h-screen bg-gray-100">
          <Header subtitle={currentUser.role} />

          <div className="bg-white border-b flex overflow-x-auto">
            {['today', 'progress', 'cast', 'calendar'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-medium text-sm capitalize ${
                  activeTab === tab ? 'text-red-600 border-b-2 border-red-600' : 'text-gray-500'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-4 space-y-4 max-w-2xl mx-auto">
            {activeTab === 'today' && (
              <>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-white rounded-xl p-3 shadow text-center">
                    <p className="text-2xl font-bold text-blue-600">{scenesBlocked}/{scenes.length}</p>
                    <p className="text-xs text-gray-600">Scenes</p>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow text-center">
                    <p className="text-2xl font-bold text-green-600">{vocalsComplete}/{songs.length}</p>
                    <p className="text-xs text-gray-600">Vocals</p>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow text-center">
                    <p className="text-2xl font-bold text-purple-600">{choreoComplete}/{songs.length}</p>
                    <p className="text-xs text-gray-600">Choreo</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-white rounded-xl p-2 shadow text-center">
                    <p className="text-lg font-bold text-orange-600">{propsReady}/{props.length}</p>
                    <p className="text-xs text-gray-600">Props</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 shadow text-center">
                    <p className="text-lg font-bold text-cyan-600">{setPiecesReady}/{setPieces.length}</p>
                    <p className="text-xs text-gray-600">Set</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 shadow text-center">
                    <p className="text-lg font-bold text-pink-600">{costumesReady}/{costumes.length}</p>
                    <p className="text-xs text-gray-600">Costumes</p>
                  </div>
                  <div className="bg-white rounded-xl p-2 shadow text-center">
                    <p className="text-lg font-bold text-indigo-600">{techReady}/{techItems.length}</p>
                    <p className="text-xs text-gray-600">Tech</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-4 shadow">
                  <h2 className="font-semibold text-gray-800 mb-3">📝 Today's Updates</h2>
                  {todaysUpdates.length === 0 ? (
                    <p className="text-sm text-gray-500 italic">No updates yet today</p>
                  ) : (
                    <div className="space-y-3">
                      {todaysUpdates.map(update => (
                        <div key={update.id} className="border-l-4 border-red-400 pl-3 py-1">
                          <p className="font-medium text-sm">{update.user_name} <span className="text-gray-500 font-normal">({update.role})</span></p>
                          {update.worked_on && <p className="text-xs text-gray-600">Worked on: {update.worked_on}</p>}
                          {update.notes && <p className="text-xs text-gray-600">Notes: {update.notes}</p>}
                          {update.attendance_absent?.length > 0 && (
                            <p className="text-xs text-red-600">Absent: {update.attendance_absent.join(', ')}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                  <button 
                    onClick={loadTodaysUpdates}
                    className="mt-3 text-sm text-red-600 font-medium"
                  >
                    ↻ Refresh
                  </button>
                </div>
              </>
            )}

            {activeTab === 'progress' && (
              <>
                <div className="bg-white rounded-xl p-4 shadow">
                  <h2 className="font-semibold text-gray-800 mb-3">Musical Numbers</h2>
                  <div className="space-y-2">
                    {songs.map(song => (
                      <div key={song.id} className="flex justify-between items-center p-2 bg-gray-50 rounded text-sm">
                        <span className="flex-1">{song.priority && '⭐'} {song.name}</span>
                        <div className="flex gap-2">
                          <span className={`px-2 py-1 rounded text-xs ${itemStatuses[`vocals-${song.id}`] ? 'bg-green-200' : 'bg-gray-200'}`}>
                            🎵{itemStatuses[`vocals-${song.id}`] ? '✓' : ''}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs ${itemStatuses[`choreo-${song.id}`] ? 'bg-purple-200' : 'bg-gray-200'}`}>
                            💃{itemStatuses[`choreo-${song.id}`] ? '✓' : ''}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'cast' && (
              <div className="bg-white rounded-xl p-4 shadow">
                <h2 className="font-semibold text-gray-800 mb-3">Cast ({cast.length})</h2>
                <div className="space-y-1 max-h-96 overflow-y-auto">
                  {cast.map(member => (
                    <div key={member.id} className="flex justify-between items-center p-2 bg-gray-50 rounded text-sm">
                      <div>
                        <span className="font-medium">{member.name}</span>
                        <span className="text-gray-500 text-xs ml-2">{member.character}</span>
                        {member.understudy && <span className="text-orange-500 text-xs ml-1">(U/S: {member.understudy})</span>}
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${getTrackColor(member.track)}`}>
                        {member.track}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'calendar' && (
              <div className="bg-white rounded-xl p-4 shadow">
                <h2 className="font-semibold text-gray-800 mb-3">Key Dates</h2>
                <div className="space-y-2 text-sm">
                  {Object.entries(keyDates).map(([key, value]) => (
                    <div key={key} className={`flex justify-between p-2 rounded ${
                      key.includes('opening') || key.includes('closing') ? 'bg-red-100 font-semibold' : 'bg-gray-50'
                    }`}>
                      <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  return null;
}
