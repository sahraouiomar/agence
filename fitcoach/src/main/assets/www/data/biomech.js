// Biomechanics reference: joint angles of the working position for key exercises
// (sources: NSCA Essentials of Strength Training; Schoenfeld 2010 squat kinematics; Escamilla 2001;
// McGill back-safe positions; ACE exercise library). Angles in degrees.
//   knee / hip / elbow: inner joint angle (180 = straight)   trunk: torso lean from vertical
//   shin: shin lean from vertical   body: shoulder-hip-ankle line (180 = perfectly straight)
// f = key position checked (0 = start, 1 = end). Used to validate the 3D positions and in the app's
// "technical diagram" on every exercise page.
(function () {
  const C = (f, angle, min, max) => ({ f, angle, min, max });
  window.BIOMECH = {
    squat: [C(1, 'knee', 55, 85), C(1, 'hip', 50, 85), C(1, 'trunk', 30, 50), C(1, 'shin', 25, 45)],
    goblet_squat: [C(1, 'knee', 55, 85), C(1, 'trunk', 15, 40)],
    back_squat: [C(1, 'knee', 55, 85), C(1, 'trunk', 35, 55)],
    smith_squat: [C(1, 'knee', 60, 90), C(1, 'trunk', 25, 50)],
    sumo_squat: [],
    jump_squat: [C(0, 'knee', 60, 95)],
    wall_sit: [C(0, 'knee', 85, 100), C(0, 'trunk', 0, 10)],
    lunge: [C(1, 'knee', 80, 105), C(1, 'knee2', 80, 105), C(1, 'trunk', 0, 15)],
    bulgarian: [C(1, 'knee', 75, 105), C(1, 'trunk', 0, 25)],
    step_up: [C(0, 'knee', 80, 110)],
    leg_press: [C(0, 'knee', 75, 100), C(1, 'knee', 160, 180)],
    hack_squat: [C(1, 'knee', 60, 95)],
    leg_extension: [C(0, 'knee', 80, 100), C(1, 'knee', 160, 180)],
    deadlift: [C(1, 'knee', 100, 135), C(1, 'hip', 50, 85), C(1, 'trunk', 45, 70), C(0, 'hip', 165, 185)],
    rdl: [C(1, 'knee', 150, 172), C(1, 'trunk', 65, 90), C(0, 'hip', 165, 185)],
    single_leg_rdl: [C(1, 'knee', 150, 175), C(1, 'trunk', 70, 95)],
    good_morning: [C(1, 'knee', 150, 175), C(1, 'trunk', 60, 90)],
    hip_thrust: [C(1, 'hip', 165, 190), C(1, 'knee', 80, 100)],
    glute_bridge: [C(1, 'hip', 165, 190)],
    single_leg_bridge: [C(1, 'hip', 160, 190)],
    pushup: [C(0, 'body', 170, 185), C(0, 'elbow', 165, 180), C(1, 'elbow', 70, 100), C(1, 'body', 170, 185)],
    diamond_pushup: [C(1, 'elbow', 60, 100), C(1, 'body', 170, 185)],
    incline_pushup: [C(1, 'elbow', 70, 105), C(1, 'body', 170, 185)],
    decline_pushup: [C(1, 'elbow', 70, 105), C(1, 'body', 170, 185)],
    plank: [C(0, 'body', 170, 185), C(0, 'elbow', 80, 100)],
    side_plank: [C(0, 'body', 170, 185)],
    bench_press: [C(1, 'elbow', 70, 100), C(0, 'elbow', 160, 180)],
    db_bench_press: [C(1, 'elbow', 70, 100)],
    chest_press_machine: [C(0, 'elbow', 60, 100), C(1, 'elbow', 160, 180)],
    dips: [C(1, 'elbow', 75, 100), C(1, 'trunk', 10, 30)],
    bench_dips: [C(1, 'elbow', 75, 105)],
    overhead_press: [C(0, 'elbow', 55, 95), C(1, 'elbow', 160, 180), C(1, 'trunk', 0, 10)],
    shoulder_press_machine: [C(0, 'elbow', 55, 95), C(1, 'elbow', 160, 180)],
    arnold_press: [C(1, 'elbow', 160, 180)],
    db_curl: [C(0, 'elbow', 160, 180), C(1, 'elbow', 25, 60)],
    hammer_curl: [C(1, 'elbow', 25, 60)],
    barbell_curl: [C(1, 'elbow', 25, 60)],
    cable_curl: [C(1, 'elbow', 25, 60)],
    triceps_pushdown: [C(0, 'elbow', 60, 100), C(1, 'elbow', 160, 180)],
    kickback: [C(1, 'elbow', 160, 180), C(0, 'trunk', 45, 75)],
    pullup: [C(0, 'elbow', 160, 180), C(1, 'elbow', 40, 85)],
    chin_up: [C(1, 'elbow', 40, 85)],
    lat_pulldown: [C(1, 'elbow', 40, 90), C(1, 'trunk', 0, 25)],
    seated_cable_row: [C(1, 'elbow', 55, 100), C(1, 'trunk', 0, 20)],
    db_row: [C(0, 'trunk', 40, 75), C(1, 'elbow', 60, 110)],
    tbar_row: [C(0, 'trunk', 40, 70)],
    inverted_row: [C(0, 'body', 165, 185), C(1, 'body', 165, 185)],
    seated_leg_curl: [C(1, 'knee', 70, 110)],
    lying_leg_curl: [C(1, 'knee', 70, 110)],
    calf_raise: [],
    rowing_machine: [C(0, 'knee', 40, 75), C(1, 'knee', 160, 180), C(1, 'trunk', 10, 35)],
  };
})();
