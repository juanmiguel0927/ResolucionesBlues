// Objeto principal que maneja el estado de la aplicación, audio, partitura VexFlow, mástil y exportación
const App = {
    state: {
        synth: null,
        chordSynth: null,
        bassSynth: null,
        clickSynth: null,
        currentTimbre: 'guitar',
        masterVolume: 85,
        isPlaying: false,
        isLooping: false,
        playBackingChord: true,
        useWalkingBass: true,
        useCountIn: true,
        useCallResponse: false,
        useSpeedTrainer: false,
        speedTrainerLoops: 0,
        usePivotArpeggio: true,
        useMelodicElaborations: true,
        guidedModeActive: false,
        guidedStepIndex: 0,
        activeMobileTab: 'inicio',
        activeProgressionFretBarIdx: -1,
        randomSequence: [],
        selectedResolutions: [],
        activeResolutionId: 'major-0',
        // Octava real de sonido para la resolución activa (3 = Grave / Do central escrito C4 en 5ta cuerda 3er traste)
        resolutionOctave: 3,
        progressionOctave: 3,
        // Etiquetas en la partitura: 'none' (por defecto), 'notes', 'formula', 'both'
        staffLabelMode: 'none',
        // Modo al pulsar × en nota aleatoria: 'rest' (cambiar por silencio, por defecto) o 'shift' (correr frase)
        deleteMode: 'rest',
        activeFingeringIndex: 0,
        currentFingerings: [],
        sequenceFingeringIndex: 0,
        sequenceFingerings: [],
        progressionBars: [],
        customScaleMode: 'formula',
        customSelectedIntervals: new Set(['1', 'b3', '4', 'b5', '5', 'b7']),
        customSelectedNotes: new Set(['C', 'D#', 'F', 'F#', 'G', 'A#']),
        // Tonalidades con bemol por defecto (Db, Eb, Gb, Ab, Bb)
        isFlatMode: true,
        tutorialActive: false,
        tutorialStepIndex: 0,
        transportEvents: [],
        favorites: [],
        theme: 'light',
        studyPlanCompleted: [],
        iosAudioUnlocked: false,
        iosSilentAudioEl: null
    },

    data: {
        intervalSemitones: {
            '1': 0, 'b2': 1, '2': 2, '#2': 3, 'b3': 3, '3': 4, '4': 5,
            '#4': 6, 'b5': 6, '5': 7, '#5': 8, 'b6': 8, '6': 9,
            'b7': 10, '7': 11, '#9': 3, '#13': 9
        },
        chromaticNotesCanonical: ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'],
        scalesData: {
            'Major': ['1', '2', '3', '4', '5', '6', '7'],
            'Minor': ['1', '2', 'b3', '4', '5', 'b6', 'b7'],
            'PentatonicMajor': ['1', '2', '3', '5', '6'],
            'PentatonicMinor': ['1', 'b3', '4', '5', 'b7'],
            'BluesMinor': ['1', 'b3', '4', 'b5', '5', 'b7'],
            'BluesMajor': ['1', '2', 'b3', '3', '5', '6'],
            'Mixolydian': ['1', '2', '3', '4', '5', '6', 'b7'],
            'Dorian': ['1', '2', 'b3', '4', '5', '6', 'b7']
        },
        resolutionsMajor: [
            { id: 'major-0', type: 'major', name: 'Resolución de #2', shortLabel: 'Res. de #2', formula: ['#2', '3', '1'] },
            { id: 'major-1', type: 'major', name: 'Resolución de b3', shortLabel: 'Res. de b3', formula: ['b3', '2', '1'] },
            { id: 'major-2', type: 'major', name: 'Resolución de 4', shortLabel: 'Res. de 4ta', formula: ['4', '#2', '3', '1'] },
            { id: 'major-3', type: 'major', name: 'Resolución de #4', shortLabel: 'Res. de #4', formula: ['3', '4', '#4', '5', '#2', '3', '1'] },
            { id: 'major-4', type: 'major', name: 'Resolución de b5', shortLabel: 'Res. de b5', formula: ['b5', '4', '#2', '3', '1'] },
            { id: 'major-5', type: 'major', name: 'Resolución de b7 versión 1', shortLabel: 'Res. de b7 (v1)', formula: ['b7', '5'] },
            { id: 'major-6', type: 'major', name: 'Resolución de b7 versión 2', shortLabel: 'Res. de b7 (v2)', formula: ['b7', '6', '5'] }
        ],
        resolutionsMinor: [
            { id: 'minor-0', type: 'minor', name: 'Resolución de 2', shortLabel: 'Res. de 2da', formula: ['2', 'b3', '1'] },
            { id: 'minor-1', type: 'minor', name: 'Resolución de b5', shortLabel: 'Res. de b5', formula: ['b5', '5', 'b3'] },
            { id: 'minor-2', type: 'minor', name: 'Resolución de b7', shortLabel: 'Res. de b7', formula: ['b7', '6', '5', 'b3'] },
            { id: 'minor-3', type: 'minor', name: 'Resolución de 6', shortLabel: 'Res. de 6ta', formula: ['6', 'b7', 'b3'] }
        ],
        enharmonicNames: {
            'C':  { sharp: 'C',  flat: 'C'  },
            'C#': { sharp: 'C#', flat: 'Db' },
            'D':  { sharp: 'D',  flat: 'D'  },
            'D#': { sharp: 'D#', flat: 'Eb' },
            'E':  { sharp: 'E',  flat: 'E'  },
            'F':  { sharp: 'F',  flat: 'F'  },
            'F#': { sharp: 'F#', flat: 'Gb' },
            'G':  { sharp: 'G',  flat: 'G'  },
            'G#': { sharp: 'G#', flat: 'Ab' },
            'A':  { sharp: 'A',  flat: 'A'  },
            'A#': { sharp: 'A#', flat: 'Bb' },
            'B':  { sharp: 'B',  flat: 'B'  }
        },
        allIntervals: ['1', 'b2', '2', '#2', 'b3', '3', '4', '#4', 'b5', '5', '#5', 'b6', '6', 'b7', '7'],
        // Notas del acorde + tensiones disponibles (sin notas a evitar) por cualidad armónica
        chordTonesAndTensions: {
            maj7: { chordTones: ['1', '3', '5', '7'], tensions: ['2', '#4', '6'], scaleSemitones: [0, 2, 4, 6, 7, 9, 11] },
            '7':  { chordTones: ['1', '3', '5', 'b7'], tensions: ['2', '#4', '6'], scaleSemitones: [0, 2, 4, 5, 7, 9, 10] },
            m7:   { chordTones: ['1', 'b3', '5', 'b7'], tensions: ['2', '4', '6'], scaleSemitones: [0, 2, 3, 5, 7, 9, 10] },
            m7b5: { chordTones: ['1', 'b3', 'b5', 'b7'], tensions: ['2', '4', 'b6'], scaleSemitones: [0, 2, 3, 5, 6, 8, 10] },
            dim7: { chordTones: ['1', 'b3', 'b5', '6'], tensions: ['2', '4'], scaleSemitones: [0, 2, 3, 5, 6, 8, 9, 11] }
        },
        // Elaboraciones melódicas organizadas (Laboratorio de Lenguaje de Jazz — Aproximaciones 1 a 23)
        // Orden métrico en 4/4 (corcheas):
        // - Impares (1, 3, 5 notas): inician en contratiempo (silencio de corchea en t.1 -> notas en 1&) para que la Nota Objetivo caiga en tiempo fuerte (t.2, t.3 o t.4)
        // - Pares (2, 4 notas): inician en tiempo fuerte (t.1) para que la Nota Objetivo caiga en tiempo fuerte (t.2 o t.3)
        jazzApproachPatterns: {
            1: [
                { name: 'Crom. Abajo (CB)', ops: ['CB'] },
                { name: 'Crom. Arriba (CA)', ops: ['CA'] },
                { name: 'Escala Arriba (SA)', ops: ['SA'] },
                { name: 'Escala Abajo (SB)', ops: ['SB'] }
            ],
            2: [
                { name: 'Encierro (SA, CB)', ops: ['SA', 'CB'] },
                { name: 'Encierro (CB, SA)', ops: ['CB', 'SA'] },
                { name: 'Doble Crom. Abajo (DCB)', ops: ['DCB'] },
                { name: 'Doble Crom. Arriba (DCA)', ops: ['DCA'] }
            ],
            3: [
                { name: 'DCB + SA', ops: ['DCB', 'SA'] },
                { name: 'DCA + CB', ops: ['DCA', 'CB'] },
                { name: 'SA + DCB', ops: ['SA', 'DCB'] },
                { name: 'CB + DCA', ops: ['CB', 'DCA'] }
            ],
            4: [
                { name: 'DCB + DCA', ops: ['DCB', 'DCA'] },
                { name: 'DCA + DCB', ops: ['DCA', 'DCB'] },
                { name: 'DCB + SA + CB', ops: ['DCB', 'SA', 'CB'] },
                { name: 'SA + DCB + SA', ops: ['SA', 'DCB', 'SA'] },
                { name: 'CB + DCA + CB', ops: ['CB', 'DCA', 'CB'] },
                { name: 'Est. Const. (T+ T- C+ C-)', ops: ['WA', 'WB', 'CA', 'CB'] },
                { name: 'Est. Const. (T+ T- C- C+)', ops: ['WA', 'WB', 'CB', 'CA'] },
                { name: 'Est. Const. (T- T+ C- C+)', ops: ['WB', 'WA', 'CB', 'CA'] },
                { name: 'Est. Const. (T- T+ C+ C-)', ops: ['WB', 'WA', 'CA', 'CB'] }
            ],
            5: [
                { name: 'DCB + DCA + CB', ops: ['DCB', 'DCA', 'CB'] },
                { name: 'DCA + DCB + CA', ops: ['DCA', 'DCB', 'CA'] },
                { name: '(CA, CB)x2 + CA', ops: ['CA', 'CB', 'CA', 'CB', 'CA'] },
                { name: '(CB, CA)x2 + CB', ops: ['CB', 'CA', 'CB', 'CA', 'CB'] }
            ]
        },
        // Afinación estándar de guitarra en MIDI real (sonido real):
        // e = E4 (64), B = B3 (59), G = G3 (55), D = D3 (50), A = A2 (45), E = E2 (40)
        // Nota escrita = sonido real + 12 semitonos (instrumento transpositor 8vb)
        guitarStrings: [
            { name: 'e', midi: 64 },
            { name: 'B', midi: 59 },
            { name: 'G', midi: 55 },
            { name: 'D', midi: 50 },
            { name: 'A', midi: 45 },
            { name: 'E', midi: 40 }
        ],
        standardsByStyle: {
            blues: [
                { id: 'blues12', name: 'Blues 12 Compases Estándar (I7–IV7–V7)', key: 'A#', bpm: 120, chords: '0:7 0:7 0:7 0:7 5:7 5:7 0:7 0:7 7:7 5:7 0:7 7:7' },
                { id: 'blues12Quick', name: 'Blues 12 Compases (Quick Change)', key: 'F', bpm: 126, chords: '0:7 5:7 0:7 0:7 5:7 5:7 0:7 0:7 7:7 5:7 0:7 7:7' },
                { id: 'bluesMinor12', name: 'Blues Menor 12 Compases (Im7–IVm7–V7)', key: 'C', bpm: 116, chords: '0:m7 0:m7 0:m7 0:m7 5:m7 5:m7 0:m7 0:m7 8:7 7:7 0:m7 7:7' },
                { id: 'billiesBounce', name: "Billie's Bounce (Charlie Parker)", key: 'F', bpm: 168, chords: '0:7 5:7 0:7 0:7 5:7 6:dim7 0:7 9:7 2:m7 7:7 0:7 7:7' },
                { id: 'nowsTheTime', name: "Now's the Time (Charlie Parker)", key: 'F', bpm: 140, chords: '0:7 5:7 0:7 0:7 5:7 5:7 0:7 9:7 2:m7 7:7 0:7 7:7' },
                { id: 'tenorMadness', name: 'Tenor Madness (Sonny Rollins)', key: 'A#', bpm: 172, chords: '0:7 5:7 0:7 0:7 5:7 6:dim7 0:7 0:7 2:m7 7:7 0:7 7:7' },
                { id: 'cJamBlues', name: 'C Jam Blues (Duke Ellington)', key: 'C', bpm: 138, chords: '0:7 0:7 0:7 0:7 5:7 5:7 0:7 0:7 2:m7 7:7 0:7 7:7' },
                { id: 'blueMonk', name: 'Blue Monk (Thelonious Monk)', key: 'A#', bpm: 124, chords: '0:7 5:7 0:7 0:7 5:7 6:dim7 0:7 0:7 7:7 5:7 0:7 7:7' },
                { id: 'straightNoChaser', name: 'Straight, No Chaser (Thelonious Monk)', key: 'F', bpm: 154, chords: '0:7 5:7 0:7 0:7 5:7 5:7 0:7 9:7 2:m7 7:7 0:7 7:7' },
                { id: 'freddieFreeloader', name: 'Freddie Freeloader (Miles Davis)', key: 'A#', bpm: 128, chords: '0:7 0:7 0:7 0:7 5:7 5:7 0:7 0:7 7:7 5:7 0:7 8:7' },
                { id: 'allBlues', name: 'All Blues (Miles Davis)', key: 'G', bpm: 140, chords: '0:7 0:7 0:7 0:7 5:7 5:7 0:7 0:7 7:7 8:7 0:7 0:7' },
                { id: 'bagsGroove', name: "Bags' Groove (Milt Jackson)", key: 'F', bpm: 132, chords: '0:7 0:7 0:7 0:7 5:7 5:7 0:7 0:7 2:m7 7:7 0:7 7:7' },
                { id: 'equinox', name: 'Equinox (John Coltrane — Blues Menor)', key: 'C#', bpm: 108, chords: '0:m7 0:m7 0:m7 0:m7 5:m7 5:m7 0:m7 0:m7 8:7 7:7 0:m7 0:m7' },
                { id: 'mrPC', name: 'Mr. P.C. (John Coltrane — Blues Menor)', key: 'C', bpm: 220, chords: '0:m7 0:m7 0:m7 0:m7 5:m7 5:m7 0:m7 0:m7 8:7 7:7 0:m7 7:7' },
                { id: 'footprints', name: 'Footprints (Wayne Shorter)', key: 'C', bpm: 132, chords: '0:m7 0:m7 0:m7 0:m7 5:m7 5:m7 0:m7 0:m7 6:m7b5 5:7 0:m7 0:m7' },
                { id: 'stolenMoments', name: 'Stolen Moments (Oliver Nelson)', key: 'C', bpm: 118, chords: '0:m7 0:m7 0:m7 0:m7 5:m7 5:m7 0:m7 0:m7 2:m7 3:m7 0:m7 7:7' },
                { id: 'auPrivave', name: 'Au Privave (Charlie Parker)', key: 'F', bpm: 180, chords: '0:7 2:m7 0:7 7:m7 5:7 5:m7 0:7 9:7 2:m7 7:7 0:7 7:7' },
                { id: 'bluesForAlice', name: 'Blues for Alice (Bird Blues)', key: 'F', bpm: 184, chords: '0:maj7 11:m7b5 9:m7 7:m7 5:7 5:m7 4:m7 3:m7 2:m7 7:7 0:maj7 7:7' },
                { id: 'birksWorks', name: "Birk's Works (Dizzy Gillespie)", key: 'F', bpm: 134, chords: '0:m7 2:m7b5 0:m7 0:m7 5:m7 5:m7 0:m7 0:m7 8:7 7:7 0:m7 7:7' },
                { id: 'turnaround4', name: 'Turnaround Blues (4c: I7–IV7–V7–I7)', key: 'C', bpm: 124, chords: '0:7 5:7 7:7 0:7' }
            ],
            swing: [
                { id: 'autumnLeaves', name: 'Autumn Leaves (Sección A — 8c)', key: 'G', bpm: 152, chords: '2:m7 7:7 0:maj7 5:maj7 11:m7b5 4:7 9:m7 9:m7' },
                { id: 'flyMeToTheMoon', name: 'Fly Me to the Moon (Sección A — 8c)', key: 'C', bpm: 128, chords: '9:m7 2:m7 7:7 0:maj7 5:maj7 11:m7b5 4:7 9:m7' },
                { id: 'allTheThings', name: 'All the Things You Are (Sección A — 8c)', key: 'G#', bpm: 160, chords: '9:m7 2:m7 7:7 0:maj7 5:maj7 7:7 0:maj7 0:maj7' },
                { id: 'takeATrain', name: 'Take the "A" Train (Sección A — 8c)', key: 'C', bpm: 162, chords: '0:maj7 0:maj7 2:7 2:7 2:m7 7:7 0:maj7 7:7' },
                { id: 'rhythmChanges', name: 'Rhythm Changes / I Got Rhythm (A — 8c)', key: 'A#', bpm: 208, chords: '0:maj7 9:m7 2:m7 7:7 4:m7 9:7 2:m7 7:7' },
                { id: 'anotherYou', name: 'There Will Never Be Another You (8c)', key: 'D#', bpm: 176, chords: '0:maj7 0:maj7 11:m7b5 4:7 9:m7 9:m7 7:m7 0:7' },
                { id: 'allOfMe', name: 'All of Me (Sección A — 8c)', key: 'C', bpm: 144, chords: '0:maj7 0:maj7 4:7 4:7 9:7 9:7 2:m7 2:m7' },
                { id: 'satinDoll', name: 'Satin Doll (Sección A — 8c)', key: 'C', bpm: 116, chords: '2:m7 7:7 4:m7 9:7 9:m7 2:7 8:m7 1:7' },
                { id: 'greenDolphin', name: 'On Green Dolphin Street (8c)', key: 'D#', bpm: 168, chords: '0:maj7 0:maj7 0:m7 0:m7 2:7 1:maj7 0:maj7 0:maj7' },
                { id: 'stellaByStarlight', name: 'Stella by Starlight (8c)', key: 'A#', bpm: 142, chords: '11:m7b5 4:7 2:m7 7:7 5:m7 10:7 0:maj7 8:7' },
                { id: 'softlyMorning', name: 'Softly, as in a Morning Sunrise (8c)', key: 'C', bpm: 156, chords: '0:m7 2:m7b5 0:m7 2:m7b5 0:m7 2:m7b5 7:7 0:m7' },
                { id: 'daysOfWine', name: 'Days of Wine and Roses (8c)', key: 'F', bpm: 136, chords: '0:maj7 10:7 9:m7 2:7 2:m7 2:m7 5:m7 10:7' },
                { id: 'justFriends', name: 'Just Friends (8c)', key: 'G', bpm: 168, chords: '5:maj7 5:maj7 5:m7 10:7 0:maj7 0:maj7 10:m7 3:7' },
                { id: 'cherokee', name: 'Cherokee (Sección A — 8c)', key: 'A#', bpm: 230, chords: '0:maj7 0:maj7 7:m7 0:7 5:maj7 5:maj7 5:m7 10:7' },
                { id: 'fourMiles', name: 'Four (Miles Davis — 8c)', key: 'D#', bpm: 184, chords: '0:maj7 0:maj7 0:m7 5:7 2:m7 2:m7 5:m7 10:7' },
                { id: 'ladyBird', name: 'Lady Bird (Tadd Dameron — 16c)', key: 'C', bpm: 172, chords: '0:maj7 0:maj7 5:m7 10:7 0:maj7 0:maj7 10:m7 3:7 8:maj7 8:maj7 9:m7 2:7 2:m7 7:7 0:maj7 8:maj7' },
                { id: 'sweetGeorgiaBrown', name: 'Sweet Georgia Brown (8c)', key: 'G#', bpm: 196, chords: '9:7 9:7 2:7 2:7 7:7 7:7 0:maj7 0:maj7' },
                { id: 'honeysuckleRose', name: 'Honeysuckle Rose (8c)', key: 'F', bpm: 154, chords: '2:m7 7:7 2:m7 7:7 2:m7 7:7 0:maj7 0:maj7' },
                { id: 'beautifulLove', name: 'Beautiful Love (8c)', key: 'D', bpm: 148, chords: '2:m7b5 7:7 0:m7 0:m7 5:m7 10:7 3:maj7 3:maj7' },
                { id: 'howHighTheMoon', name: 'How High the Moon (8c)', key: 'G', bpm: 188, chords: '0:maj7 0:maj7 0:m7 5:7 10:maj7 10:maj7 10:m7 3:7' }
            ],
            bossa: [
                { id: 'blueBossa', name: 'Blue Bossa (Forma completa — 16c)', key: 'C', bpm: 142, chords: '0:m7 0:m7 5:m7 5:m7 2:m7b5 7:7 0:m7 0:m7 3:m7 8:7 1:maj7 1:maj7 2:m7b5 7:7 0:m7 7:7' },
                { id: 'ipanema', name: 'The Girl from Ipanema (A — 8c)', key: 'F', bpm: 128, chords: '0:maj7 0:maj7 2:7 2:7 2:m7 1:7 0:maj7 1:7' },
                { id: 'blackOrpheus', name: 'Black Orpheus / Manhã de Carnaval (8c)', key: 'A', bpm: 124, chords: '0:m7 2:m7b5 0:m7 2:m7b5 0:m7 5:m7 10:7 3:maj7' },
                { id: 'wave', name: 'Wave (A.C. Jobim — 12c)', key: 'D', bpm: 134, chords: '0:maj7 11:dim7 9:m7 2:7 5:maj7 5:m7 0:maj7 9:7 2:7 7:7 0:maj7 7:7' },
                { id: 'corcovado', name: 'Corcovado / Quiet Nights (8c)', key: 'C', bpm: 112, chords: '9:m7 8:dim7 7:m7 0:7 5:maj7 5:m7 4:m7 9:7' },
                { id: 'desafinado', name: 'Desafinado (A.C. Jobim — 8c)', key: 'F', bpm: 132, chords: '0:maj7 0:maj7 2:7 2:7 2:m7 7:7 4:m7 9:7' },
                { id: 'howInsensitive', name: 'How Insensitive (Jobim — 8c)', key: 'D', bpm: 108, chords: '0:m7 0:m7 11:dim7 11:dim7 10:m7 10:m7 8:maj7 8:maj7' },
                { id: 'triste', name: 'Triste (A.C. Jobim — 8c)', key: 'A', bpm: 136, chords: '0:maj7 0:maj7 10:maj7 10:maj7 0:maj7 2:m7 7:7 0:maj7' },
                { id: 'meditation', name: 'Meditation (Jobim — 8c)', key: 'C', bpm: 114, chords: '0:maj7 0:maj7 11:7 11:7 0:maj7 9:7 2:m7 7:7' },
                { id: 'oneNoteSamba', name: 'One Note Samba (Jobim — 8c)', key: 'A#', bpm: 148, chords: '2:m7 1:7 0:m7 11:7 2:m7 1:7 0:maj7 0:maj7' },
                { id: 'recordaMe', name: 'Recorda Me (Joe Henderson — 16c)', key: 'A', bpm: 154, chords: '0:m7 0:m7 0:m7 0:m7 5:m7 5:m7 5:m7 10:7 3:maj7 3:m7 8:7 1:maj7 2:m7b5 7:7 0:m7 7:7' },
                { id: 'songForMyFather', name: 'Song for My Father (Horace Silver — 16c)', key: 'F', bpm: 122, chords: '0:m7 0:m7 10:7 10:7 8:7 7:7 0:m7 0:m7 10:7 10:7 8:7 7:7 0:m7 0:m7 10:7 0:m7' },
                { id: 'stThomas', name: 'St. Thomas (Sonny Rollins — 16c)', key: 'C', bpm: 176, chords: '0:maj7 4:m7 2:m7 7:7 0:maj7 4:m7 2:m7 7:7 4:m7 9:7 2:m7 7:7 0:maj7 5:maj7 2:m7 0:maj7' },
                { id: 'ceora', name: 'Ceora (Lee Morgan — 8c)', key: 'G#', bpm: 130, chords: '0:maj7 2:m7 4:m7 5:maj7 5:m7 10:7 3:maj7 7:7' },
                { id: 'watchWhatHappens', name: 'Watch What Happens (8c)', key: 'D#', bpm: 136, chords: '0:maj7 0:maj7 2:m7 7:7 2:m7 7:7 0:maj7 0:maj7' },
                { id: 'summerSamba', name: 'Summer Samba / So Nice (8c)', key: 'F', bpm: 138, chords: '0:maj7 0:maj7 2:7 2:7 2:m7 7:7 0:maj7 7:7' },
                { id: 'chegaDeSaudade', name: 'Chega de Saudade (Jobim — 8c)', key: 'D', bpm: 132, chords: '0:m7 2:7 2:m7b5 7:7 0:m7 5:m7 2:m7b5 7:7' },
                { id: 'dindi', name: 'Dindi (Jobim — 8c)', key: 'D#', bpm: 106, chords: '0:maj7 10:maj7 0:maj7 10:maj7 0:maj7 9:m7 2:m7 7:7' },
                { id: 'oBarquinho', name: 'Little Boat / O Barquinho (8c)', key: 'A#', bpm: 140, chords: '0:maj7 2:7 2:m7 7:7 0:maj7 9:m7 2:m7 7:7' },
                { id: 'aguaDeBeber', name: 'Agua de Beber (Jobim — 8c)', key: 'A', bpm: 144, chords: '0:m7 0:m7 2:m7b5 7:7 0:m7 5:m7 2:m7b5 7:7' }
            ],
            modal: [
                { id: 'soWhat', name: 'So What (Miles Davis — 16c)', key: 'D', bpm: 136, chords: '0:m7 0:m7 0:m7 0:m7 0:m7 0:m7 0:m7 0:m7 1:m7 1:m7 1:m7 1:m7 0:m7 0:m7 0:m7 0:m7' },
                { id: 'impressions', name: 'Impressions (John Coltrane — 8c)', key: 'D', bpm: 224, chords: '0:m7 0:m7 0:m7 0:m7 1:m7 1:m7 1:m7 1:m7' },
                { id: 'cantaloupe', name: 'Cantaloupe Island (Herbie Hancock — 16c)', key: 'F', bpm: 116, chords: '0:m7 0:m7 0:m7 0:m7 8:7 8:7 8:7 8:7 2:m7 2:m7 2:m7 2:m7 0:m7 0:m7 0:m7 0:m7' },
                { id: 'maidenVoyage', name: 'Maiden Voyage (Herbie Hancock — 16c)', key: 'D', bpm: 118, chords: '0:7 0:7 0:7 0:7 3:7 3:7 3:7 3:7 1:7 1:7 1:7 1:7 10:7 10:7 0:7 0:7' },
                { id: 'watermelonMan', name: 'Watermelon Man (Herbie Hancock — 16c)', key: 'F', bpm: 124, chords: '0:7 0:7 0:7 0:7 5:7 5:7 0:7 0:7 7:7 5:7 7:7 5:7 7:7 5:7 0:7 0:7' },
                { id: 'chameleon', name: 'Chameleon (Herbie Hancock — 8c)', key: 'A#', bpm: 102, chords: '0:m7 5:7 0:m7 5:7 0:m7 5:7 0:m7 5:7' },
                { id: 'littleSunflower', name: 'Little Sunflower (Freddie Hubbard — 16c)', key: 'D', bpm: 128, chords: '0:m7 0:m7 0:m7 0:m7 0:m7 0:m7 0:m7 0:m7 1:maj7 1:maj7 1:maj7 1:maj7 0:maj7 0:maj7 0:m7 0:m7' },
                { id: 'milestones', name: 'Milestones (Miles Davis — 8c)', key: 'G', bpm: 216, chords: '0:m7 0:m7 0:m7 0:m7 5:m7 5:m7 5:m7 5:m7' },
                { id: 'takeFive', name: 'Take Five (Paul Desmond — 8c)', key: 'D#', bpm: 174, chords: '0:m7 7:m7 0:m7 7:m7 0:m7 7:m7 0:m7 7:m7' },
                { id: 'blueInGreen', name: 'Blue in Green (Miles Davis — 8c)', key: 'D', bpm: 64, chords: '10:maj7 9:7 2:m7 7:7 0:m7 5:7 10:maj7 9:7' },
                { id: 'passionDance', name: 'Passion Dance (McCoy Tyner — 8c)', key: 'F', bpm: 210, chords: '0:7 0:7 0:7 0:7 5:7 5:7 0:7 0:7' },
                { id: 'mercyMercy', name: 'Mercy, Mercy, Mercy (Joe Zawinul — 8c)', key: 'A#', bpm: 94, chords: '0:7 5:7 0:7 5:7 0:7 7:7 5:7 0:7' },
                { id: 'theChicken', name: 'The Chicken (Jaco Pastorius — 16c)', key: 'A#', bpm: 104, chords: '0:7 0:7 0:7 0:7 5:7 5:7 5:7 5:7 2:7 2:7 7:7 7:7 0:7 0:7 0:7 0:7' },
                { id: 'coldDuckTime', name: 'Cold Duck Time (Eddie Harris — 8c)', key: 'F', bpm: 112, chords: '0:7 10:7 0:7 10:7 5:7 3:7 0:7 7:7' },
                { id: 'redClay', name: 'Red Clay (Freddie Hubbard — 8c)', key: 'C#', bpm: 116, chords: '0:m7 10:m7 8:7 7:7 0:m7 10:m7 8:7 7:7' },
                { id: 'killerJoe', name: 'Killer Joe (Benny Golson — 8c)', key: 'C', bpm: 114, chords: '0:7 10:7 0:7 10:7 0:7 10:7 0:7 10:7' },
                { id: 'moanin', name: "Moanin' (Bobby Timmons — 8c)", key: 'F', bpm: 128, chords: '0:m7 8:7 7:7 0:m7 5:m7 10:7 3:maj7 7:7' },
                { id: 'workSong', name: 'Work Song (Nat Adderley — 16c)', key: 'F', bpm: 132, chords: '0:m7 0:m7 0:m7 0:m7 0:m7 0:m7 7:7 7:7 0:m7 0:m7 5:m7 5:m7 8:7 7:7 0:m7 0:m7' },
                { id: 'sugar', name: 'Sugar (Stanley Turrentine — 16c)', key: 'C', bpm: 126, chords: '0:m7 0:m7 2:m7b5 7:7 0:m7 0:m7 2:m7b5 7:7 5:m7 5:m7 0:m7 0:m7 8:7 7:7 0:m7 7:7' },
                { id: 'nardis', name: 'Nardis (Miles Davis — 8c)', key: 'E', bpm: 142, chords: '0:m7 1:maj7 7:7 0:maj7 5:m7 6:maj7 0:m7 0:m7' }
            ],
            bebop: [
                { id: 'tuneUp', name: 'Tune Up (Miles Davis — 16c)', key: 'D', bpm: 184, chords: '2:m7 7:7 0:maj7 0:maj7 0:m7 5:7 10:maj7 10:maj7 10:m7 3:7 8:maj7 8:maj7 2:m7 7:7 0:maj7 7:7' },
                { id: 'solar', name: 'Solar (Miles Davis — 12c)', key: 'C', bpm: 164, chords: '0:m7 0:m7 7:m7 0:7 5:maj7 5:maj7 5:m7 10:7 3:maj7 2:m7b5 7:7 0:m7' },
                { id: 'misty', name: 'Misty (Erroll Garner — Balada 8c)', key: 'D#', bpm: 68, chords: '0:maj7 7:m7 0:7 5:maj7 5:m7 10:7 0:maj7 7:7' },
                { id: 'bodyAndSoul', name: 'Body and Soul (Balada — 8c)', key: 'C#', bpm: 64, chords: '2:m7 7:7 0:maj7 5:7 4:m7 3:dim7 2:m7 7:7' },
                { id: 'confirmation', name: 'Confirmation (Charlie Parker — 8c)', key: 'F', bpm: 204, chords: '0:maj7 11:m7b5 9:m7 7:m7 5:7 2:7 2:m7 7:7' },
                { id: 'donnaLee', name: 'Donna Lee (Charlie Parker — 8c)', key: 'G#', bpm: 220, chords: '0:maj7 9:7 2:7 2:7 2:m7 7:7 0:maj7 7:7' },
                { id: 'ornithology', name: 'Ornithology (Charlie Parker — 8c)', key: 'G', bpm: 208, chords: '0:maj7 0:maj7 0:m7 5:7 10:maj7 10:maj7 10:m7 3:7' },
                { id: 'scrapple', name: 'Scrapple from the Apple (8c)', key: 'F', bpm: 192, chords: '2:m7 7:7 2:m7 7:7 0:maj7 5:maj7 2:m7 7:7' },
                { id: 'joySpring', name: 'Joy Spring (Clifford Brown — 8c)', key: 'F', bpm: 180, chords: '0:maj7 2:m7 7:7 0:maj7 5:m7 10:7 3:maj7 7:7' },
                { id: 'oleo', name: 'Oleo (Sonny Rollins — 8c)', key: 'A#', bpm: 224, chords: '0:maj7 9:7 2:m7 7:7 4:m7 9:7 2:m7 7:7' },
                { id: 'airegin', name: 'Airegin (Sonny Rollins — 8c)', key: 'F', bpm: 216, chords: '0:m7 0:m7 0:7 0:7 5:m7 5:m7 5:7 5:7' },
                { id: 'doxy', name: 'Doxy (Sonny Rollins — 16c)', key: 'A#', bpm: 144, chords: '0:7 9:7 2:7 7:7 0:7 0:7 5:7 6:dim7 0:7 9:7 2:7 7:7 0:7 5:7 0:7 7:7' },
                { id: 'giantSteps', name: 'Giant Steps (John Coltrane — 8c)', key: 'B', bpm: 236, chords: '0:maj7 8:maj7 4:maj7 0:maj7 2:m7 7:7 0:maj7 8:maj7' },
                { id: 'momentsNotice', name: "Moment's Notice (Coltrane — 8c)", key: 'D#', bpm: 212, chords: '2:m7 7:7 3:m7 8:7 1:maj7 5:m7 10:7 0:maj7' },
                { id: 'naima', name: 'Naima (John Coltrane — Balada 8c)', key: 'G#', bpm: 60, chords: '10:m7 8:m7 0:maj7 1:maj7 10:m7 8:m7 0:maj7 0:maj7' },
                { id: 'roundMidnight', name: "'Round Midnight (Monk — Balada 8c)", key: 'D#', bpm: 62, chords: '0:m7 9:m7b5 8:m7 1:7 2:m7b5 7:7 0:m7 7:7' },
                { id: 'myFunnyValentine', name: 'My Funny Valentine (Balada — 8c)', key: 'C', bpm: 66, chords: '0:m7 0:m7 5:m7 5:m7 8:maj7 2:m7b5 7:7 0:m7' },
                { id: 'sentimentalMood', name: 'In a Sentimental Mood (Balada — 8c)', key: 'D', bpm: 68, chords: '0:m7 0:m7 5:m7 5:m7 10:7 3:maj7 2:m7b5 7:7' },
                { id: 'georgiaOnMyMind', name: 'Georgia on My Mind (Balada — 8c)', key: 'F', bpm: 66, chords: '0:maj7 4:7 9:m7 5:m7 0:maj7 9:7 2:m7 7:7' },
                { id: 'lullabyOfBirdland', name: 'Lullaby of Birdland (8c)', key: 'F', bpm: 144, chords: '0:m7 2:m7b5 7:7 0:m7 8:maj7 2:m7b5 7:7 0:m7' }
            ]
        },
        // Plan de Trabajo Guiado (6 fases progresivas aplicadas al repertorio real)
        studyPlan: [
            {
                id: 'phase-1',
                phase: 'Fase 1 · Fundamentos',
                title: 'Resoluciones Mayores Base (#2 y b3)',
                goal: 'Asimilar el cromatismo #2 → 3 → 1 y la caída b3 → 2 → 1 en posición grave (8vb) y octava arriba (+8va).',
                focusResIds: ['major-0', 'major-1'],
                resLabel: 'Res. de #2 (#2-3-1) y Res. de b3 (b3-2-1)',
                style: 'blues',
                standardId: 'blues12',
                standardLabel: 'Blues 12 Compases (Bb)',
                practiceKey: 'A#',
                practiceScale: 'BluesMajor',
                studyBpm: 96,
                octave: 3
            },
            {
                id: 'phase-2',
                phase: 'Fase 2 · Blue Note',
                title: 'Tensión de 4ª y b5 (4 y b5)',
                goal: 'Incorporar la blue note (b5) y la 4ª justa resolviendo sobre acordes dominantes con enlaces suaves.',
                focusResIds: ['major-2', 'major-4'],
                resLabel: 'Res. de 4ta (4-#2-3-1) y Res. de b5 (b5-4-#2-3-1)',
                style: 'blues',
                standardId: 'blueMonk',
                standardLabel: 'Blue Monk (Thelonious Monk — Bb)',
                practiceKey: 'A#',
                practiceScale: 'Mixolydian',
                studyBpm: 108,
                octave: 3
            },
            {
                id: 'phase-3',
                phase: 'Fase 3 · Swing II–V–I',
                title: 'Resoluciones desde b7 (v1, v2) y #4',
                goal: 'Conectar dominantes V7 hacia Imaj7 usando el descenso desde la b7 hacia la 5ª y la línea cromática #4.',
                focusResIds: ['major-5', 'major-6', 'major-3'],
                resLabel: 'Res. de b7 (v1/v2) y Res. de #4',
                style: 'swing',
                standardId: 'autumnLeaves',
                standardLabel: 'Autumn Leaves (G)',
                practiceKey: 'G',
                practiceScale: 'Major',
                studyBpm: 126,
                octave: 4
            },
            {
                id: 'phase-4',
                phase: 'Fase 4 · Lenguaje Menor',
                title: 'Resoluciones Menores (2 y b5)',
                goal: 'Articular acordes m7 con tensión de 2ª mayor y tritono hacia b3 en dos octavas del mástil.',
                focusResIds: ['minor-0', 'minor-1'],
                resLabel: 'Res. de 2da (2-b3-1) y Res. de b5 (b5-5-b3)',
                style: 'modal',
                standardId: 'soWhat',
                standardLabel: 'So What (Miles Davis — Dm)',
                practiceKey: 'D',
                practiceScale: 'Dorian',
                studyBpm: 118,
                octave: 3
            },
            {
                id: 'phase-5',
                phase: 'Fase 5 · Bossa Nova',
                title: 'Resoluciones Menores (b7 y 6)',
                goal: 'Unir acordes menores (Cm7, Fm7) con el II–V–I mayor en Db cuidando la conducción de voces de 1–2 semitonos.',
                focusResIds: ['minor-2', 'minor-3'],
                resLabel: 'Res. de b7 (b7-6-5-b3) y Res. de 6ta (6-b7-b3)',
                style: 'bossa',
                standardId: 'blueBossa',
                standardLabel: 'Blue Bossa (Kenny Dorham — Cm)',
                practiceKey: 'C',
                practiceScale: 'Minor',
                studyBpm: 124,
                octave: 4
            },
            {
                id: 'phase-6',
                phase: 'Fase 6 · Integración',
                title: 'Solo Completo: Resoluciones + Aproximaciones + Pivote',
                goal: 'Equilibrar un solo jazz-blues alternando todas las resoluciones con aproximaciones métricas (1–5 notas) y arpegios pivote.',
                focusResIds: null,
                resLabel: 'Todas las Resoluciones + Aproximaciones y Pivote',
                style: 'blues',
                standardId: 'billiesBounce',
                standardLabel: "Billie's Bounce (Charlie Parker — F)",
                practiceKey: 'F',
                practiceScale: 'Mixolydian',
                studyBpm: 148,
                octave: 4
            }
        ]
    },

    elements: {},

    init: function () {
        this.registerServiceWorker();
        this.setupIOSAudioUnlock();
        this.initSplashScreen();
        this.cacheElements();
        this.initTheme();
        this.loadFavoritesFromStorage();
        this.loadStudyPlanProgress();
        this.bindEvents();
        this.updateRootNoteSelector('C');
        this.populateStandardsForStyle('blues');
        this.updateProgressionKeySelector('original');
        this.generateIntervalsUI();
        this.generateChromaticNotesUI();
        this.setCustomScaleMode('formula');
        this.state.resolutionOctave = parseInt(this.elements.octaveSelect.value, 10) || 3;
        this.focusWorkflowSection('resolutions');
        this.updateUI();
        this.renderFavoritesUI();
        this.renderStudyPlanUI();
    },

    registerServiceWorker: function () {
        try {
            if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
                navigator.serviceWorker.register('./sw.js').catch(() => {});
            }
        } catch { /* ignorar en file:// */ }
    },

    initSplashScreen: function () {
        const splash = document.getElementById('splash-screen');
        if (!splash) {
            document.body.classList.remove('splash-active');
            this.openWelcomeModal();
            return;
        }

        let dismissed = false;
        const dismissSplash = () => {
            if (dismissed) return;
            dismissed = true;
            splash.classList.add('splash-fade-out');
            document.body.classList.remove('splash-active');
            setTimeout(() => {
                splash.remove();
                this.openWelcomeModal();
            }, 780);
        };

        // Duración total ~5.2 segundos (4.8s de presentación + transición suave)
        const timerId = setTimeout(dismissSplash, 4800);

        splash.addEventListener('click', () => {
            this.unlockIOSAudio();
            clearTimeout(timerId);
            dismissSplash();
        });
    },

    cacheElements: function () {
        this.elements = {
            scaleSelect: document.getElementById('scaleSelect'),
            customScaleInputContainer: document.getElementById('customScaleInputContainer'),
            rootNoteSelector: document.getElementById('rootNote'),
            octaveSelect: document.getElementById('octaveSelect'),
            enharmonicToggleButton: document.getElementById('enharmonicToggleButton'),
            numNotesSelect: document.getElementById('numNotesSelect'),
            bpmInput: document.getElementById('bpm'),
            bpmValue: document.getElementById('bpmValue'),
            volumeRange: document.getElementById('volumeRange'),
            volumeValue: document.getElementById('volumeValue'),
            rhythmSelector: document.getElementById('rhythm'),
            timbreSelect: document.getElementById('timbreSelect'),
            loopToggleButton: document.getElementById('loopToggleButton'),
            chordToggleButton: document.getElementById('chordToggleButton'),
            walkingBassToggleButton: document.getElementById('walkingBassToggleButton'),
            countInToggleButton: document.getElementById('countInToggleButton'),
            callResponseToggleButton: document.getElementById('callResponseToggleButton'),
            speedTrainerToggleButton: document.getElementById('speedTrainerToggleButton'),
            playbackStatusBanner: document.getElementById('playback-status-banner'),
            pivotToggleButton: document.getElementById('pivotToggleButton'),
            elaborationsToggleButton: document.getElementById('elaborationsToggleButton'),
            generateButton: document.getElementById('generate-sequence-button'),
            majorResolutionsPanel: document.getElementById('major-resolutions-panel'),
            minorResolutionsPanel: document.getElementById('minor-resolutions-panel'),
            playButton: document.getElementById('play-combination-button'),
            stopButton: document.getElementById('stop-button'),
            playFinalButton: document.getElementById('play-final-button'),
            stopFinalButton: document.getElementById('stop-final-button'),
            clearButton: document.getElementById('clear-selection-button'),
            finalCombinationList: document.getElementById('final-combination-list'),
            formulaModeButton: document.getElementById('formulaModeButton'),
            notesModeButton: document.getElementById('notesModeButton'),
            intervalGrid: document.getElementById('intervalGrid'),
            chromaticNotesGrid: document.getElementById('chromaticNotesGrid'),
            activeResolutionTitle: document.getElementById('active-resolution-title'),
            activeResolutionMeta: document.getElementById('active-resolution-meta'),
            playActiveResolutionButton: document.getElementById('play-active-resolution-button'),
            resolutionOctaveButtons: document.getElementById('resolution-octave-buttons'),
            staffLabelModeButtons: document.getElementById('staff-label-mode-buttons'),
            resolutionStaffContainer: document.getElementById('resolution-staff-container'),
            fingeringTabs: document.getElementById('fingering-tabs'),
            guitarFretboardContainer: document.getElementById('guitar-fretboard-container'),
            guitarTabContainer: document.getElementById('guitar-tab-container'),
            sequenceChordBadge: document.getElementById('sequence-chord-badge'),
            sequenceOctaveButtons: document.getElementById('sequence-octave-buttons'),
            deleteModeButtons: document.getElementById('delete-mode-buttons'),
            sequenceStaffContainer: document.getElementById('sequence-staff-container'),
            sequenceFingeringTabs: document.getElementById('sequence-fingering-tabs'),
            sequenceFretboardContainer: document.getElementById('sequence-fretboard-container'),
            sequenceTabContainer: document.getElementById('sequence-tab-container'),
            progressionStyleSelect: document.getElementById('progressionStyleSelect'),
            progressionSelect: document.getElementById('progressionSelect'),
            progressionKeySelect: document.getElementById('progressionKeySelect'),
            progressionDensity: document.getElementById('progressionDensity'),
            progressionOctaveButtons: document.getElementById('progression-octave-buttons'),
            progressionDeleteModeButtons: document.getElementById('progression-delete-mode-buttons'),
            progressionPanel: document.getElementById('progression-panel'),
            generateProgressionButton: document.getElementById('generate-progression-button'),
            playProgressionButton: document.getElementById('play-progression-button'),
            stopProgressionButton: document.getElementById('stop-progression-button'),
            progressionBarsGrid: document.getElementById('progression-bars-grid'),
            progressionStaffContainer: document.getElementById('progression-staff-container'),
            progressionFretboardLabel: document.getElementById('progression-fretboard-label'),
            progressionFretboardContainer: document.getElementById('progression-fretboard-container'),
            progressionTabContainer: document.getElementById('progression-tab-container'),
            exportProgressionJpegButton: document.getElementById('export-progression-jpeg-button'),
            exportProgressionPdfButton: document.getElementById('export-progression-pdf-button'),
            welcomeModeBackdrop: document.getElementById('welcome-mode-backdrop'),
            welcomeModeModal: document.getElementById('welcome-mode-modal'),
            mobileBottomNav: document.getElementById('mobile-bottom-nav'),
            chooseGuidedModeBtn: document.getElementById('choose-guided-mode-btn'),
            chooseFreeModeBtn: document.getElementById('choose-free-mode-btn'),
            guidedSessionBar: document.getElementById('guided-session-bar'),
            guidedStepBadge: document.getElementById('guided-step-badge'),
            guidedStepTitle: document.getElementById('guided-step-title'),
            guidedStepDesc: document.getElementById('guided-step-desc'),
            guidedProgressFill: document.getElementById('guided-progress-fill'),
            guidedPrevBtn: document.getElementById('guided-prev-btn'),
            guidedPlayBtn: document.getElementById('guided-play-btn'),
            guidedNextBtn: document.getElementById('guided-next-btn'),
            guidedExitBtn: document.getElementById('guided-exit-btn'),
            themeToggleButton: document.getElementById('theme-toggle-button'),
            openStudyPlanButton: document.getElementById('open-study-plan-button'),
            studyPlanPanel: document.getElementById('study-plan-panel'),
            studyPlanGrid: document.getElementById('study-plan-grid'),
            studyPlanProgressBadge: document.getElementById('study-plan-progress-badge'),
            studyPlanProgressFill: document.getElementById('study-plan-progress-fill'),
            resetStudyPlanButton: document.getElementById('reset-study-plan-button'),
            collapseUnusedButton: document.getElementById('collapse-unused-button'),
            expandAllButton: document.getElementById('expand-all-button'),
            startTutorialButton: document.getElementById('start-tutorial-button'),
            panelFinalCombination: document.getElementById('panel-final-combination'),
            panelInspector: document.getElementById('resolution-inspector-panel'),
            panelMajor: document.getElementById('panel-major-resolutions'),
            panelMinor: document.getElementById('panel-minor-resolutions'),
            panelFavorites: document.getElementById('favorites-panel'),
            tutorialBackdrop: document.getElementById('tutorial-backdrop'),
            tutorialCard: document.getElementById('tutorial-card'),
            tutorialStepBadge: document.getElementById('tutorial-step-badge'),
            tutorialProgressFill: document.getElementById('tutorial-progress-fill'),
            tutorialTitle: document.getElementById('tutorial-title'),
            tutorialBody: document.getElementById('tutorial-body'),
            tutorialTip: document.getElementById('tutorial-tip'),
            tutorialPrevBtn: document.getElementById('tutorial-prev-btn'),
            tutorialNextBtn: document.getElementById('tutorial-next-btn'),
            tutorialCloseBtn: document.getElementById('tutorial-close-btn'),
            exportJpegButton: document.getElementById('export-jpeg-button'),
            exportPdfButton: document.getElementById('export-pdf-button'),
            saveFavoriteButton: document.getElementById('save-favorite-button'),
            favoritesList: document.getElementById('favorites-list'),
            toastContainer: document.getElementById('toast-container')
        };
    },

    bindEvents: function () {
        const el = this.elements;
        el.scaleSelect.addEventListener('change', () => this.handleScaleSelectChange());
        el.rootNoteSelector.addEventListener('change', () => {
            this.state.activeFingeringIndex = 0;
            this.updateUI();
        });
        const handleOctaveChange = (oct) => {
            this.state.resolutionOctave = oct;
            this.state.progressionOctave = oct;
            this.elements.octaveSelect.value = String(oct);
            this.state.activeFingeringIndex = 0;
            this.state.sequenceFingeringIndex = 0;
            this.syncProgressionOctaveButtons();
            this.updateUI();
            if (this.state.progressionBars.length > 0) {
                this.generateProgression();
            }
        };

        el.octaveSelect.addEventListener('change', () => {
            handleOctaveChange(parseInt(el.octaveSelect.value, 10) || 3);
        });
        el.resolutionOctaveButtons.addEventListener('click', (event) => {
            const btn = event.target.closest('button[data-octave]');
            if (!btn) return;
            const oct = parseInt(btn.getAttribute('data-octave'), 10);
            if (!Number.isNaN(oct)) handleOctaveChange(oct);
        });
        el.sequenceOctaveButtons.addEventListener('click', (event) => {
            const btn = event.target.closest('button[data-octave]');
            if (!btn) return;
            const oct = parseInt(btn.getAttribute('data-octave'), 10);
            if (!Number.isNaN(oct)) handleOctaveChange(oct);
        });
        el.progressionOctaveButtons.addEventListener('click', (event) => {
            const btn = event.target.closest('button[data-octave]');
            if (!btn) return;
            const oct = parseInt(btn.getAttribute('data-octave'), 10);
            if (!Number.isNaN(oct)) {
                this.state.progressionOctave = oct;
                this.syncProgressionOctaveButtons();
                this.generateProgression();
            }
        });
        el.generateProgressionButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this.focusWorkflowSection('progression');
            this.generateProgression();
        });
        el.playProgressionButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this.focusWorkflowSection('progression');
            this.playProgression();
        });
        el.stopProgressionButton.addEventListener('click', (e) => {
            e.stopPropagation();
            this.stopPlayback();
        });

        if (el.volumeRange) {
            el.volumeRange.addEventListener('input', () => {
                const vol = parseInt(el.volumeRange.value, 10);
                this.applyMasterVolume(Number.isNaN(vol) ? 85 : vol);
            });
        }

        // Barra de navegación inferior fija (móvil y tablet < 1024px)
        if (el.mobileBottomNav) {
            el.mobileBottomNav.addEventListener('click', (event) => {
                const btn = event.target.closest('.bottom-nav-item[data-tab]');
                if (!btn) return;
                const tab = btn.getAttribute('data-tab');
                if (tab) {
                    this.setMobileTab(tab, { scrollToTop: true, autoExpand: true });
                }
            });
        }

        // Modal de bienvenida (Modo Guiado vs. Modo Libre) y Barra Guiada Automática
        if (el.chooseGuidedModeBtn) {
            el.chooseGuidedModeBtn.addEventListener('click', () => {
                this.unlockIOSAudio();
                this.closeWelcomeModal();
                this.startGuidedMode();
            });
        }
        if (el.chooseFreeModeBtn) {
            el.chooseFreeModeBtn.addEventListener('click', () => {
                this.unlockIOSAudio();
                this.closeWelcomeModal();
                this.focusWorkflowSection('resolutions');
            });
        }
        if (el.guidedPrevBtn) {
            el.guidedPrevBtn.addEventListener('click', () => this.prevGuidedStep());
        }
        if (el.guidedPlayBtn) {
            el.guidedPlayBtn.addEventListener('click', () => this.playCurrentGuidedStep());
        }
        if (el.guidedNextBtn) {
            el.guidedNextBtn.addEventListener('click', () => this.nextGuidedStep());
        }
        if (el.guidedExitBtn) {
            el.guidedExitBtn.addEventListener('click', () => this.exitGuidedMode());
        }

        // Nuevos controles de práctica avanzada (Walking Bass, Cuenta Previa, Pregunta/Respuesta, Acelerador)
        if (el.walkingBassToggleButton) {
            el.walkingBassToggleButton.addEventListener('click', () => this.toggleWalkingBass());
        }
        if (el.countInToggleButton) {
            el.countInToggleButton.addEventListener('click', () => this.toggleCountIn());
        }
        if (el.callResponseToggleButton) {
            el.callResponseToggleButton.addEventListener('click', () => this.toggleCallResponse());
        }
        if (el.speedTrainerToggleButton) {
            el.speedTrainerToggleButton.addEventListener('click', () => this.toggleSpeedTrainer());
        }

        // Botones globales de tema, plan de trabajo, minimizar inactivas / expandir todo / tutorial
        if (el.themeToggleButton) {
            el.themeToggleButton.addEventListener('click', () => this.toggleTheme());
        }
        if (el.openStudyPlanButton) {
            el.openStudyPlanButton.addEventListener('click', () => {
                this.focusWorkflowSection('study-plan');
                if (el.studyPlanPanel) {
                    el.studyPlanPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }
        if (el.resetStudyPlanButton) {
            el.resetStudyPlanButton.addEventListener('click', () => {
                this.state.studyPlanCompleted = [];
                this.persistStudyPlanProgress();
                this.renderStudyPlanUI();
                this.showMessage('Progreso del plan de trabajo reiniciado.', 'info');
            });
        }
        el.collapseUnusedButton.addEventListener('click', () => this.collapseUnusedPanels());
        el.expandAllButton.addEventListener('click', () => this.expandAllPanels());
        el.startTutorialButton.addEventListener('click', () => this.startTutorial());
        el.tutorialPrevBtn.addEventListener('click', () => this.showTutorialStep(this.state.tutorialStepIndex - 1));
        el.tutorialNextBtn.addEventListener('click', () => {
            if (this.state.tutorialStepIndex >= this.getTutorialSteps().length - 1) {
                this.closeTutorial();
            } else {
                this.showTutorialStep(this.state.tutorialStepIndex + 1);
            }
        });
        el.tutorialCloseBtn.addEventListener('click', () => this.closeTutorial());
        el.tutorialBackdrop.addEventListener('click', () => this.closeTutorial());

        // Paneles minimizables individuales
        document.querySelectorAll('.collapsible-panel .panel-header-bar').forEach(header => {
            header.addEventListener('click', (event) => {
                // No colapsar si se hizo clic en un botón de acción dentro de la cabecera (Play/Stop/Generar)
                if (event.target.closest('button') && !event.target.closest('.collapse-toggle-btn')) {
                    return;
                }
                const panel = header.closest('.collapsible-panel');
                if (panel) {
                    this.setPanelCollapsed(panel, !panel.classList.contains('collapsed'));
                }
            });
        });
        el.staffLabelModeButtons.addEventListener('click', (event) => {
            const btn = event.target.closest('button[data-label-mode]');
            if (!btn) return;
            const mode = btn.getAttribute('data-label-mode');
            if (mode) {
                this.state.staffLabelMode = mode;
                Array.from(el.staffLabelModeButtons.querySelectorAll('button')).forEach(b => {
                    b.classList.toggle('selected', b.getAttribute('data-label-mode') === mode);
                });
                this.updateUI();
            }
        });
        const setDeleteMode = (mode) => {
            if (!mode) return;
            this.state.deleteMode = mode;
            [el.deleteModeButtons, el.progressionDeleteModeButtons].forEach(group => {
                if (!group) return;
                Array.from(group.querySelectorAll('button')).forEach(b => {
                    b.classList.toggle('selected', b.getAttribute('data-delete-mode') === mode);
                });
            });
        };

        el.deleteModeButtons.addEventListener('click', (event) => {
            const btn = event.target.closest('button[data-delete-mode]');
            if (btn) setDeleteMode(btn.getAttribute('data-delete-mode'));
        });
        el.progressionDeleteModeButtons.addEventListener('click', (event) => {
            const btn = event.target.closest('button[data-delete-mode]');
            if (btn) setDeleteMode(btn.getAttribute('data-delete-mode'));
        });

        el.progressionStyleSelect.addEventListener('change', () => {
            this.populateStandardsForStyle(el.progressionStyleSelect.value);
            this.updateProgressionKeySelector(el.progressionKeySelect.value || 'original');
            this.applyStandardBpm(this.getSelectedStandard());
            if (this.state.progressionBars.length > 0) {
                this.generateProgression();
            }
        });
        el.progressionSelect.addEventListener('change', () => {
            this.updateProgressionKeySelector(el.progressionKeySelect.value || 'original');
            this.applyStandardBpm(this.getSelectedStandard());
            if (this.state.progressionBars.length > 0) {
                this.generateProgression();
            }
        });
        el.progressionKeySelect.addEventListener('change', () => {
            if (this.state.progressionBars.length > 0) {
                this.generateProgression();
            }
        });
        el.exportProgressionJpegButton.addEventListener('click', () => this.exportProgressionAsJPEG());
        el.exportProgressionPdfButton.addEventListener('click', () => this.exportProgressionAsPDF());
        el.rhythmSelector.addEventListener('change', () => this.updateUI());
        el.timbreSelect.addEventListener('change', () => {
            this.state.currentTimbre = el.timbreSelect.value;
            this.rebuildLeadSynth();
        });
        el.enharmonicToggleButton.addEventListener('click', () => this.toggleEnharmonicMode());
        el.loopToggleButton.addEventListener('click', () => this.toggleLoop());
        el.chordToggleButton.addEventListener('click', () => this.toggleBackingChord());
        el.pivotToggleButton.addEventListener('click', () => this.togglePivotArpeggio());
        el.elaborationsToggleButton.addEventListener('click', () => this.toggleMelodicElaborations());
        el.generateButton.addEventListener('click', () => this.generateSequence());
        el.majorResolutionsPanel.addEventListener('click', (e) => this.handleResolutionClick(e));
        el.minorResolutionsPanel.addEventListener('click', (e) => this.handleResolutionClick(e));
        el.playButton.addEventListener('click', () => this.playCombinedSequence());
        el.stopButton.addEventListener('click', () => this.stopPlayback());
        el.playFinalButton.addEventListener('click', () => this.playCombinedSequence());
        el.stopFinalButton.addEventListener('click', () => this.stopPlayback());
        el.clearButton.addEventListener('click', () => this.clearAll());
        el.finalCombinationList.addEventListener('click', (e) => this.handleFinalCombinationClick(e));
        el.formulaModeButton.addEventListener('click', () => this.setCustomScaleMode('formula'));
        el.notesModeButton.addEventListener('click', () => this.setCustomScaleMode('notes'));
        el.bpmInput.addEventListener('input', (event) => {
            el.bpmValue.textContent = event.target.value;
            if (typeof Tone !== 'undefined' && Tone.Transport) {
                Tone.Transport.bpm.value = parseInt(event.target.value, 10);
            }
        });
        el.playActiveResolutionButton.addEventListener('click', () => this.playActiveResolution());
        el.exportJpegButton.addEventListener('click', () => this.exportAsJPEG());
        el.exportPdfButton.addEventListener('click', () => this.exportAsPDF());
        el.saveFavoriteButton.addEventListener('click', () => this.saveCurrentAsFavorite());

        document.addEventListener('keydown', (event) => {
            if (this.state.tutorialActive) {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    this.closeTutorial();
                } else if (event.key === 'ArrowRight') {
                    event.preventDefault();
                    if (this.state.tutorialStepIndex >= this.getTutorialSteps().length - 1) this.closeTutorial();
                    else this.showTutorialStep(this.state.tutorialStepIndex + 1);
                } else if (event.key === 'ArrowLeft') {
                    event.preventDefault();
                    this.showTutorialStep(this.state.tutorialStepIndex - 1);
                }
                return;
            }

            const tag = event.target.tagName;
            if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

            if (event.code === 'Space') {
                event.preventDefault();
                if (this.state.isPlaying) {
                    this.stopPlayback();
                } else {
                    this.playCombinedSequence();
                }
            } else if (event.key === 'g' || event.key === 'G') {
                event.preventDefault();
                this.generateSequence();
            } else if (event.key === 'l' || event.key === 'L') {
                event.preventDefault();
                this.toggleLoop();
            }
        });
    },

    // =========================================================================
    // MOTOR DE AUDIO (Tone.js con Tone.Transport + Compatibilidad total iPhone/iOS)
    // =========================================================================
    // En iPhone (iOS Safari/Chrome/WebView):
    // 1. Web Audio API queda silenciado por defecto si el botón físico de silencio está activo (modo "ambient").
    //    Usamos navigator.audioSession.type = 'playback' (iOS 17+) y un <audio> WAV silencioso en memoria
    //    disparado en el gesto del usuario para forzar la sesión de audio a "playback" en todos los iOS.
    // 2. AudioContext entra en estado 'suspended' o 'interrupted' al bloquear pantalla o cambiar de app;
    //    se reactiva de forma síncrona en cada gesto táctil y al volver a primer plano.
    getSilentWavDataUri: function () {
        // WAV PCM mono 8kHz silencioso (44 bytes de cabecera + 8 bytes de silencio)
        return 'data:audio/wav;base64,UklGRjIAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhDgAAAAAAAAAAAAAAAAAAAAAA';
    },

    unlockIOSAudio: function () {
        // 1) Forzar categoría de sesión de audio 'playback' en iOS 17+ (suena incluso con el interruptor de silencio)
        try {
            if (typeof navigator !== 'undefined' && navigator.audioSession && navigator.audioSession.type !== 'playback') {
                navigator.audioSession.type = 'playback';
            }
        } catch { /* ignorar si el navegador no soporta audioSession */ }

        // 2) Disparar un elemento HTML5 <audio> silencioso en gesto de usuario (activa canal de audio en todos los iPhone)
        try {
            if (!this.state.iosSilentAudioEl) {
                const audioEl = document.createElement('audio');
                audioEl.setAttribute('playsinline', '');
                audioEl.setAttribute('webkit-playsinline', '');
                audioEl.setAttribute('x-webkit-airplay', 'deny');
                audioEl.preload = 'auto';
                audioEl.volume = 0.01;
                audioEl.src = this.getSilentWavDataUri();
                this.state.iosSilentAudioEl = audioEl;
            }
            const audioEl = this.state.iosSilentAudioEl;
            if (audioEl && audioEl.paused) {
                const playPromise = audioEl.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(() => {});
                }
            }
        } catch { /* ignorar restricciones previas al gesto */ }

        // 3) Desbloquear AudioContext de Tone.js de forma síncrona (incluye estado 'interrupted' exclusivo de iOS)
        if (typeof Tone !== 'undefined') {
            try {
                const rawCtx = Tone.context && (Tone.context.rawContext || Tone.context._context);
                if (rawCtx && rawCtx.state !== 'running') {
                    const resumePromise = rawCtx.resume();
                    if (resumePromise && typeof resumePromise.catch === 'function') {
                        resumePromise.catch(() => {});
                    }
                }
                if (Tone.context && Tone.context.state !== 'running') {
                    const startPromise = Tone.start();
                    if (startPromise && typeof startPromise.catch === 'function') {
                        startPromise.catch(() => {});
                    }
                }
                // Reproducir un buffer de 1 muestra silenciosa directamente en Web Audio para despertar el hardware de iOS
                if (rawCtx && !this.state.iosAudioUnlocked) {
                    const buffer = rawCtx.createBuffer(1, 1, rawCtx.sampleRate || 44100);
                    const source = rawCtx.createBufferSource();
                    source.buffer = buffer;
                    source.connect(rawCtx.destination);
                    if (typeof source.start === 'function') {
                        source.start(0);
                    }
                    this.state.iosAudioUnlocked = true;
                }
            } catch { /* se reintentará en el siguiente gesto */ }
        }
    },

    setupIOSAudioUnlock: function () {
        const handleGestureUnlock = () => {
            const rawCtx = typeof Tone !== 'undefined' && Tone.context
                ? (Tone.context.rawContext || Tone.context._context)
                : null;
            const needsUnlock = !this.state.iosAudioUnlocked || !rawCtx || rawCtx.state !== 'running';
            if (needsUnlock) {
                this.unlockIOSAudio();
            }
        };

        ['touchstart', 'touchend', 'pointerdown', 'click'].forEach((evt) => {
            document.addEventListener(evt, handleGestureUnlock, { passive: true, capture: true });
        });

        // Recuperar el audio automáticamente si el usuario bloquea el iPhone o cambia de app ('interrupted')
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible') {
                this.state.iosAudioUnlocked = false;
                if (typeof Tone !== 'undefined' && Tone.context) {
                    const rawCtx = Tone.context.rawContext || Tone.context._context;
                    if (rawCtx && rawCtx.state !== 'running') {
                        rawCtx.resume().catch(() => {});
                    }
                }
            }
        });
    },

    initTone: async function () {
        if (typeof Tone === 'undefined') {
            this.showMessage('Tone.js no está disponible.', 'error');
            return false;
        }
        try {
            // Desbloqueo síncrono para iOS antes de cualquier await
            this.unlockIOSAudio();

            const rawCtx = Tone.context && (Tone.context.rawContext || Tone.context._context);
            if (rawCtx && rawCtx.state !== 'running') {
                await rawCtx.resume();
            }
            if (Tone.context.state !== 'running') {
                await Tone.start();
            }
            if (!this.state.synth) {
                this.rebuildLeadSynth();
            }
            if (!this.state.chordSynth) {
                this.state.chordSynth = new Tone.PolySynth(Tone.Synth, {
                    oscillator: { type: 'sine' },
                    envelope: { attack: 0.12, decay: 0.25, sustain: 0.35, release: 1.0 }
                }).toDestination();
                this.state.chordSynth.volume.value = -16;
            }
            if (!this.state.bassSynth) {
                this.state.bassSynth = new Tone.Synth({
                    oscillator: { type: 'triangle' },
                    envelope: { attack: 0.015, decay: 0.28, sustain: 0.28, release: 0.35 }
                }).toDestination();
                this.state.bassSynth.volume.value = -8;
            }
            if (!this.state.clickSynth) {
                this.state.clickSynth = new Tone.Synth({
                    oscillator: { type: 'triangle' },
                    envelope: { attack: 0.002, decay: 0.045, sustain: 0, release: 0.03 }
                }).toDestination();
                this.state.clickSynth.volume.value = -9;
            }
            this.applyMasterVolume(this.state.masterVolume);
            return true;
        } catch (error) {
            console.error('Error initializing Tone.js:', error);
            this.showMessage('Ocurrió un error al inicializar el audio.', 'error');
            return false;
        }
    },

    applyMasterVolume: function (percent) {
        const clamped = Math.max(0, Math.min(100, percent));
        this.state.masterVolume = clamped;
        if (this.elements.volumeRange) {
            this.elements.volumeRange.value = String(clamped);
        }
        if (this.elements.volumeValue) {
            this.elements.volumeValue.textContent = `${clamped}%`;
        }
        if (typeof Tone !== 'undefined' && Tone.Destination) {
            if (clamped === 0) {
                Tone.Destination.mute = true;
            } else {
                Tone.Destination.mute = false;
                // Curva logarítmica suave en decibeles (-36 dB a +2 dB) con rampa anti-clics
                const db = 20 * Math.log10(clamped / 100) + 2;
                Tone.Destination.volume.rampTo(Math.max(-36, Math.min(2, db)), 0.06);
            }
        }
    },

    rebuildLeadSynth: function () {
        if (typeof Tone === 'undefined') return;
        if (this.state.synth) {
            this.state.synth.dispose();
            this.state.synth = null;
        }
        const timbre = this.state.currentTimbre;
        if (timbre === 'guitar') {
            this.state.synth = new Tone.PolySynth(Tone.Synth, {
                oscillator: { type: 'triangle' },
                envelope: { attack: 0.008, decay: 0.35, sustain: 0.18, release: 0.9 }
            }).toDestination();
            this.state.synth.volume.value = -3;
        } else if (timbre === 'rhodes') {
            this.state.synth = new Tone.PolySynth(Tone.FMSynth, {
                harmonicity: 2,
                modulationIndex: 2.2,
                oscillator: { type: 'sine' },
                envelope: { attack: 0.015, decay: 0.45, sustain: 0.25, release: 1.1 },
                modulation: { type: 'sine' },
                modulationEnvelope: { attack: 0.01, decay: 0.3, sustain: 0.05, release: 0.4 }
            }).toDestination();
            this.state.synth.volume.value = -4;
        } else if (timbre === 'organ') {
            this.state.synth = new Tone.PolySynth(Tone.Synth, {
                oscillator: { type: 'fatsawtooth', count: 3, spread: 12 },
                envelope: { attack: 0.03, decay: 0.08, sustain: 0.75, release: 0.25 }
            }).toDestination();
            this.state.synth.volume.value = -11;
        } else {
            this.state.synth = new Tone.PolySynth(Tone.FMSynth, {
                oscillator: { type: 'triangle' },
                envelope: { attack: 0.04, decay: 0.12, sustain: 0.3, release: 0.8 }
            }).toDestination();
            this.state.synth.volume.value = -5;
        }
    },

    playSingleMidiNote: async function (soundingMidi) {
        const ready = await this.initTone();
        if (!ready || !this.state.synth) return;
        const freq = Tone.Midi(soundingMidi).toFrequency();
        this.state.synth.triggerAttackRelease(freq, 0.5);
    },

    // =========================================================================
    // CONTROLES Y ESCALAS
    // =========================================================================
    handleScaleSelectChange: function () {
        const isCustom = this.elements.scaleSelect.value === 'Custom';
        this.elements.customScaleInputContainer.classList.toggle('hidden', !isCustom);
        this.updateUI();
    },

    setCustomScaleMode: function (mode) {
        this.state.customScaleMode = mode;
        this.elements.formulaModeButton.classList.toggle('selected', mode === 'formula');
        this.elements.notesModeButton.classList.toggle('selected', mode === 'notes');
        this.elements.intervalGrid.classList.toggle('hidden', mode === 'notes');
        this.elements.chromaticNotesGrid.classList.toggle('hidden', mode === 'formula');
    },

    toggleLoop: function () {
        this.state.isLooping = !this.state.isLooping;
        const btn = this.elements.loopToggleButton;
        btn.classList.toggle('selected', this.state.isLooping);
        btn.setAttribute('aria-pressed', String(this.state.isLooping));
        btn.textContent = `Bucle: ${this.state.isLooping ? 'ON' : 'OFF'}`;
    },

    toggleBackingChord: function () {
        this.state.playBackingChord = !this.state.playBackingChord;
        const btn = this.elements.chordToggleButton;
        btn.classList.toggle('selected', this.state.playBackingChord);
        btn.setAttribute('aria-pressed', String(this.state.playBackingChord));
        btn.textContent = `Acorde Base (7ª): ${this.state.playBackingChord ? 'ON' : 'OFF'}`;
    },

    toggleWalkingBass: function () {
        this.state.useWalkingBass = !this.state.useWalkingBass;
        const btn = this.elements.walkingBassToggleButton;
        if (!btn) return;
        btn.classList.toggle('selected', this.state.useWalkingBass);
        btn.setAttribute('aria-pressed', String(this.state.useWalkingBass));
        btn.textContent = `Walking Bass: ${this.state.useWalkingBass ? 'ON' : 'OFF'}`;
    },

    toggleCountIn: function () {
        this.state.useCountIn = !this.state.useCountIn;
        const btn = this.elements.countInToggleButton;
        if (!btn) return;
        btn.classList.toggle('selected', this.state.useCountIn);
        btn.setAttribute('aria-pressed', String(this.state.useCountIn));
        btn.textContent = `Cuenta Previa (4): ${this.state.useCountIn ? 'ON' : 'OFF'}`;
    },

    toggleCallResponse: function () {
        this.state.useCallResponse = !this.state.useCallResponse;
        const btn = this.elements.callResponseToggleButton;
        if (!btn) return;
        btn.classList.toggle('selected', this.state.useCallResponse);
        btn.setAttribute('aria-pressed', String(this.state.useCallResponse));
        btn.textContent = `Pregunta/Respuesta: ${this.state.useCallResponse ? 'ON' : 'OFF'}`;
    },

    toggleSpeedTrainer: function () {
        this.state.useSpeedTrainer = !this.state.useSpeedTrainer;
        this.state.speedTrainerLoops = 0;
        const btn = this.elements.speedTrainerToggleButton;
        if (!btn) return;
        btn.classList.toggle('selected', this.state.useSpeedTrainer);
        btn.setAttribute('aria-pressed', String(this.state.useSpeedTrainer));
        btn.textContent = `Acelerador (+5 BPM): ${this.state.useSpeedTrainer ? 'ON' : 'OFF'}`;
        if (this.state.useSpeedTrainer && !this.state.isLooping) {
            this.toggleLoop();
            this.showMessage('Bucle activado automáticamente para el Acelerador (+5 BPM cada 2 vueltas).', 'info');
        }
    },

    setPlaybackStatusBanner: function (text, mode = '') {
        const banner = this.elements.playbackStatusBanner;
        if (!banner) return;
        if (!text) {
            banner.classList.add('hidden');
            banner.classList.remove('status-countin', 'status-response');
            banner.textContent = '';
            return;
        }
        banner.textContent = text;
        banner.classList.remove('hidden', 'status-countin', 'status-response');
        if (mode === 'countin') banner.classList.add('status-countin');
        if (mode === 'response') banner.classList.add('status-response');
    },

    // Genera 4 negras de Walking Bass (octava 2) para un compás de 4/4 con aproximación cromática al siguiente acorde
    buildWalkingBassMidisForBar: function (rootCanonical, quality, nextRootCanonical = null) {
        const rootIdx = this.data.chromaticNotesCanonical.indexOf(rootCanonical || 'C');
        let rootMidi = 36 + rootIdx; // C2..B2 (rango natural de contrabajo / guitarra grave)
        if (rootMidi > 45) rootMidi -= 12; // Mantener grave (E1..A2)
        if (rootMidi < 36) rootMidi += 12;

        const isMinor = ['m7', 'm7b5', 'dim7'].includes(quality);
        const isDim = quality === 'm7b5' || quality === 'dim7';
        const thirdSemi = isMinor ? 3 : 4;
        const fifthSemi = isDim ? 6 : 7;

        const beat1 = rootMidi;
        const beat2 = rootMidi + thirdSemi;
        const beat3 = rootMidi + fifthSemi;

        let beat4 = rootMidi + (isMinor ? 10 : 9);
        if (nextRootCanonical) {
            const nextIdx = this.data.chromaticNotesCanonical.indexOf(nextRootCanonical);
            let nextRootMidi = 36 + nextIdx;
            if (nextRootMidi > 45) nextRootMidi -= 12;
            if (nextRootMidi < 36) nextRootMidi += 12;
            // Aproximación cromática de 1 semitono (desde abajo o desde arriba según cercanía al beat 3)
            const below = nextRootMidi - 1;
            const above = nextRootMidi + 1;
            beat4 = Math.abs(beat3 - below) <= Math.abs(beat3 - above) ? below : above;
        }
        return [beat1, beat2, beat3, beat4];
    },

    togglePivotArpeggio: function () {
        this.state.usePivotArpeggio = !this.state.usePivotArpeggio;
        const btn = this.elements.pivotToggleButton;
        btn.classList.toggle('selected', this.state.usePivotArpeggio);
        btn.setAttribute('aria-pressed', String(this.state.usePivotArpeggio));
        btn.textContent = `Arpegio Pivote: ${this.state.usePivotArpeggio ? 'ON' : 'OFF'}`;
    },

    toggleMelodicElaborations: function () {
        this.state.useMelodicElaborations = !this.state.useMelodicElaborations;
        const btn = this.elements.elaborationsToggleButton;
        btn.classList.toggle('selected', this.state.useMelodicElaborations);
        btn.setAttribute('aria-pressed', String(this.state.useMelodicElaborations));
        btn.textContent = `Elaboraciones Jazz: ${this.state.useMelodicElaborations ? 'ON' : 'OFF'}`;
    },

    generateIntervalsUI: function () {
        this.elements.intervalGrid.innerHTML = '';
        this.data.allIntervals.forEach(interval => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'note-item';
            if (this.state.customSelectedIntervals.has(interval)) {
                button.classList.add('selected-chip');
            }
            button.textContent = interval;
            button.setAttribute('data-interval', interval);
            button.addEventListener('click', () => {
                if (this.state.customSelectedIntervals.has(interval)) {
                    this.state.customSelectedIntervals.delete(interval);
                    button.classList.remove('selected-chip');
                } else {
                    this.state.customSelectedIntervals.add(interval);
                    button.classList.add('selected-chip');
                }
            });
            this.elements.intervalGrid.appendChild(button);
        });
    },

    generateChromaticNotesUI: function () {
        this.elements.chromaticNotesGrid.innerHTML = '';
        this.data.chromaticNotesCanonical.forEach(canonicalNote => {
            const noteToDisplay = this.state.isFlatMode
                ? this.data.enharmonicNames[canonicalNote].flat
                : this.data.enharmonicNames[canonicalNote].sharp;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'note-item';
            if (this.state.customSelectedNotes.has(canonicalNote)) {
                button.classList.add('selected-chip');
            }
            button.textContent = noteToDisplay;
            button.setAttribute('data-note', canonicalNote);
            button.addEventListener('click', () => {
                if (this.state.customSelectedNotes.has(canonicalNote)) {
                    this.state.customSelectedNotes.delete(canonicalNote);
                    button.classList.remove('selected-chip');
                } else {
                    this.state.customSelectedNotes.add(canonicalNote);
                    button.classList.add('selected-chip');
                }
            });
            this.elements.chromaticNotesGrid.appendChild(button);
        });
    },

    updateRootNoteSelector: function (currentRoot = 'C') {
        const rootNoteSelector = this.elements.rootNoteSelector;
        rootNoteSelector.innerHTML = '';
        this.data.chromaticNotesCanonical.forEach((canonical) => {
            const option = document.createElement('option');
            option.value = canonical;
            option.textContent = this.state.isFlatMode
                ? this.data.enharmonicNames[canonical].flat
                : this.data.enharmonicNames[canonical].sharp;
            rootNoteSelector.appendChild(option);
        });
        rootNoteSelector.value = currentRoot;
    },

    toggleEnharmonicMode: function () {
        const currentRoot = this.elements.rootNoteSelector.value;
        const currentProgKey = this.elements.progressionKeySelect ? this.elements.progressionKeySelect.value : 'original';
        this.state.isFlatMode = !this.state.isFlatMode;
        this.elements.enharmonicToggleButton.textContent = this.state.isFlatMode
            ? 'Mostrar Sostenidos (#)'
            : 'Mostrar Bemoles (b)';
        this.updateRootNoteSelector(currentRoot);
        this.populateStandardsForStyle(this.elements.progressionStyleSelect?.value || 'blues', this.elements.progressionSelect?.value);
        this.updateProgressionKeySelector(currentProgKey);
        this.generateChromaticNotesUI();
        this.updateUI();
    },

    // =========================================================================
    // TEORÍA MUSICAL Y TRANSPOSICIÓN DE GUITARRA (8vb)
    // =========================================================================
    getAllResolutions: function () {
        return [...this.data.resolutionsMajor, ...this.data.resolutionsMinor];
    },

    getResolutionById: function (id) {
        return this.getAllResolutions().find(res => res.id === id) || null;
    },

    getNoteName: function (rootCanonical, interval) {
        const rootIndex = this.data.chromaticNotesCanonical.indexOf(rootCanonical);
        const semitones = this.data.intervalSemitones[interval];
        if (semitones === undefined) return 'N/A';
        const targetIndex = (rootIndex + semitones + 12) % 12;
        const canonicalTarget = this.data.chromaticNotesCanonical[targetIndex];

        if (interval.includes('b')) {
            return this.data.enharmonicNames[canonicalTarget].flat;
        }
        if (interval.includes('#')) {
            return this.data.enharmonicNames[canonicalTarget].sharp;
        }
        return this.state.isFlatMode
            ? this.data.enharmonicNames[canonicalTarget].flat
            : this.data.enharmonicNames[canonicalTarget].sharp;
    },

    /**
     * Construye información de nota coherente con la guitarra como instrumento transpositor:
     * - soundingOctave: octava REAL que suena (ej. C3 = MIDI 48 = 5ta cuerda 3er traste)
     * - writtenMidi = soundingMidi + 12 (ej. C4 = Do central en clave de Sol 8vb)
     */
    buildNoteInfo: function (interval, type = 'resolution', overrideSoundingOctave = null, overrideRootCanonical = null) {
        const rootCanonical = overrideRootCanonical || this.elements.rootNoteSelector.value || 'C';
        const soundingOctave = overrideSoundingOctave !== null
            ? overrideSoundingOctave
            : (parseInt(this.elements.octaveSelect.value, 10) || 3);

        const rootIndex = this.data.chromaticNotesCanonical.indexOf(rootCanonical);
        const semitones = this.data.intervalSemitones[interval] ?? 0;

        // Sonido real en la guitarra (MIDI)
        const rootSoundingMidi = (soundingOctave + 1) * 12 + rootIndex;
        const soundingMidi = rootSoundingMidi + semitones;

        // Escritura para guitarra: una octava arriba del sonido real
        const writtenMidi = soundingMidi + 12;
        const writtenOctave = Math.floor(writtenMidi / 12) - 1;
        const realOctave = Math.floor(soundingMidi / 12) - 1;

        const noteName = this.getNoteName(rootCanonical, interval);
        return {
            interval,
            type,
            midi: soundingMidi,         // MIDI real (audio y trastes de guitarra)
            writtenMidi,                // MIDI escrito (partitura clave de Sol 8vb)
            realOctave,
            writtenOctave,
            noteName,
            letter: noteName[0],
            accidental: noteName.slice(1)
        };
    },

    getDisplayNoteName: function (canonical) {
        const entry = this.data.enharmonicNames[canonical];
        if (!entry) return canonical;
        return this.state.isFlatMode ? entry.flat : entry.sharp;
    },

    getPhraseChordInfo: function () {
        const rootCanonical = this.elements.rootNoteSelector.value || 'C';
        const rootDisplay = this.getDisplayNoteName(rootCanonical);
        const scaleVal = this.elements.scaleSelect.value;

        const selectedResObjs = this.state.selectedResolutions
            .map(id => this.getResolutionById(id))
            .filter(Boolean);

        const hasMajorRes = selectedResObjs.some(r => r.type === 'major');
        const hasMinorRes = selectedResObjs.some(r => r.type === 'minor');

        let isMinor = ['Minor', 'PentatonicMinor', 'BluesMinor', 'Dorian'].includes(scaleVal);
        if (hasMajorRes && !hasMinorRes) {
            isMinor = false;
        } else if (hasMinorRes && !hasMajorRes) {
            isMinor = true;
        } else if (hasMajorRes && hasMinorRes) {
            isMinor = false; // Blues mixto sobre dominante 7
        }

        const quality = isMinor ? 'm7' : '7';
        return {
            rootCanonical,
            rootDisplay,
            quality,
            isMinor,
            symbol: `${rootDisplay}${quality}`
        };
    },

    // Convierte un MIDI real (guitarra 8vb) en noteInfo completo con intervalo respecto a rootCanonical
    buildNoteInfoFromMidi: function (soundingMidi, rootCanonical, type = 'random', preferFlatOrSharp = null) {
        const rootIdx = this.data.chromaticNotesCanonical.indexOf(rootCanonical || 'C');
        const noteIdx = ((soundingMidi % 12) + 12) % 12;
        const canonical = this.data.chromaticNotesCanonical[noteIdx];
        const useFlat = preferFlatOrSharp === 'b' ? true : (preferFlatOrSharp === '#' ? false : this.state.isFlatMode);
        const noteName = useFlat
            ? this.data.enharmonicNames[canonical].flat
            : this.data.enharmonicNames[canonical].sharp;

        const semitones = (noteIdx - rootIdx + 12) % 12;
        const intervalBySemi = ['1', 'b2', '2', 'b3', '3', '4', 'b5', '5', 'b6', '6', 'b7', '7'];
        const writtenMidi = soundingMidi + 12;

        return {
            interval: intervalBySemi[semitones] || '1',
            type,
            midi: soundingMidi,
            writtenMidi,
            realOctave: Math.floor(soundingMidi / 12) - 1,
            writtenOctave: Math.floor(writtenMidi / 12) - 1,
            noteName,
            letter: noteName[0],
            accidental: noteName.slice(1),
            isRest: false
        };
    },

    // Puntaje de conducción de voces: prioridad absoluta a 1-2 semitonos (medio tono o tono), máx. 4ta justa (5)
    scoreVoiceLeadingDistance: function (dist) {
        if (dist === 0) return 100;
        if (dist <= 2) return dist;          // Prioridad 1: medio tono (1) o tono (2)
        if (dist <= 5) return 8 + dist;      // Prioridad 2: hasta 4ta justa (3..5)
        return 30 + dist;                    // Evitar saltos > 4ta justa
    },

    // Genera elaboraciones melódicas (CB, CA, SA, SB, DCB, DCA, WA, WB) apuntando a targetMidi
    buildApproachElaborationNotes: function (ops, targetMidi, rootCanonical, scaleSemitones) {
        const rootIdx = this.data.chromaticNotesCanonical.indexOf(rootCanonical || 'C');
        const extendedScaleMidis = [];
        for (let oct = 1; oct <= 6; oct++) {
            scaleSemitones.forEach(semi => {
                extendedScaleMidis.push((oct + 1) * 12 + rootIdx + semi);
            });
        }
        extendedScaleMidis.sort((a, b) => a - b);

        const getDiatonic = (midi, dir) => {
            if (dir > 0) return extendedScaleMidis.find(m => m > midi) ?? (midi + 2);
            for (let i = extendedScaleMidis.length - 1; i >= 0; i--) {
                if (extendedScaleMidis[i] < midi) return extendedScaleMidis[i];
            }
            return midi - 2;
        };

        const out = [];
        ops.forEach(op => {
            switch (op) {
                case 'CB': out.push({ midi: targetMidi - 1, dir: '#' }); break;
                case 'CA': out.push({ midi: targetMidi + 1, dir: 'b' }); break;
                case 'WB': out.push({ midi: targetMidi - 2, dir: '#' }); break;
                case 'WA': out.push({ midi: targetMidi + 2, dir: 'b' }); break;
                case 'SB': out.push({ midi: getDiatonic(targetMidi, -1), dir: null }); break;
                case 'SA': out.push({ midi: getDiatonic(targetMidi, 1), dir: null }); break;
                case 'DCB':
                    out.push({ midi: targetMidi - 2, dir: '#' });
                    out.push({ midi: targetMidi - 1, dir: '#' });
                    break;
                case 'DCA':
                    out.push({ midi: targetMidi + 2, dir: 'b' });
                    out.push({ midi: targetMidi + 1, dir: 'b' });
                    break;
            }
        });

        if (out.some(n => n.midi < 40 || n.midi > 84)) return null;
        return out.map(n => this.buildNoteInfoFromMidi(n.midi, rootCanonical, 'random', n.dir));
    },

    // Genera Arpegio Pivote desde CUALQUIER inversión del arpegio (Inv. 0, 1, 2, 3)
    // Ejemplo: Inv.0 C4 E4 G4 B4 -> C5 E4 G4 B4 | Inv.1 E4 G4 B4 C5 -> E5 G4 B4 C5
    buildBestPivotArpeggioNotes: function (rootCanonical, quality, baseOct, count, prevBarEndMidi, resStartMidi) {
        const chordDef = this.data.chordTonesAndTensions[quality] || this.data.chordTonesAndTensions['7'];
        const rootIdx = this.data.chromaticNotesCanonical.indexOf(rootCanonical || 'C');
        const baseIntervals = chordDef.chordTones.map(iv => this.data.intervalSemitones[iv] ?? 0);
        const pivotLen = Math.min(4, count);
        const candidates = [];

        const octavesToTry = [baseOct, baseOct - 1].filter(o => o >= 2 && o <= 5);
        octavesToTry.forEach(oct => {
            const rootMidi = (oct + 1) * 12 + rootIdx;
            for (let inv = 0; inv < 4; inv++) {
                // Construir la inversión ascendente desde la nota inv
                const invSemis = [];
                for (let k = 0; k < 4; k++) {
                    const idx = (inv + k) % 4;
                    const wrap = (inv + k) >= 4 ? 12 : 0;
                    invSemis.push(baseIntervals[idx] + wrap);
                }
                // Aplicar pivote a la primera nota de la inversión (+12 semitonos)
                const pivotedMidis = invSemis.slice(0, pivotLen).map((semi, idx) => {
                    return rootMidi + semi + (idx === 0 ? 12 : 0);
                });

                if (pivotedMidis.some(m => m < 40 || m > 84)) continue;

                const firstMidi = pivotedMidis[0];
                const lastMidi = pivotedMidis[pivotedMidis.length - 1];

                // Si el pivote cierra directamente contra la resolución, validar entrada <= 4ta justa (sin repetir)
                let endScore = 0;
                if (resStartMidi !== null && pivotLen === count) {
                    const distEnd = Math.abs(lastMidi - resStartMidi);
                    if (distEnd === 0 || distEnd > 5) continue;
                    endScore = this.scoreVoiceLeadingDistance(distEnd) * 1.4;
                }

                // Evaluar salida desde la resolución anterior (prioridad 1-2 semitonos, máx. 4ta justa)
                let startScore = 0;
                if (prevBarEndMidi !== null) {
                    const distStart = Math.abs(firstMidi - prevBarEndMidi);
                    startScore = this.scoreVoiceLeadingDistance(distStart);
                }

                candidates.push({
                    inv,
                    score: endScore + startScore + Math.random() * 0.8,
                    notes: pivotedMidis.map(m => this.buildNoteInfoFromMidi(m, rootCanonical, 'random'))
                });
            }
        });

        if (candidates.length === 0) return null;
        candidates.sort((a, b) => a.score - b.score);
        const top = candidates.slice(0, Math.min(2, candidates.length));
        return top[Math.floor(Math.random() * top.length)];
    },

    getCombinedSequenceEntries: function () {
        const oct = parseInt(this.elements.octaveSelect.value, 10) || 3;
        const rootCanonical = this.elements.rootNoteSelector.value || 'C';
        const entries = this.state.randomSequence.map(item => {
            if (typeof item === 'object' && Number.isFinite(item.explicitMidi)) {
                const info = this.buildNoteInfoFromMidi(item.explicitMidi, rootCanonical, 'random', item.dir || null);
                info.isRest = !!item.isRest;
                return info;
            }
            const interval = typeof item === 'string' ? item : item.interval;
            const isRest = typeof item === 'object' && !!item.isRest;
            const octOffset = typeof item === 'object' && Number.isFinite(item.octaveOffset) ? item.octaveOffset : 0;
            const info = this.buildNoteInfo(interval, 'random', oct + octOffset);
            info.isRest = isRest;
            return info;
        });
        this.state.selectedResolutions.forEach((id, resIdx) => {
            const resolution = this.getResolutionById(id);
            if (resolution) {
                const groupId = `seq-res-${resIdx}-${resolution.id}`;
                const shortLabel = resolution.shortLabel || resolution.name;
                resolution.formula.forEach(interval => {
                    const info = this.buildNoteInfo(interval, 'resolution', oct);
                    info.isRest = false;
                    info.resGroupId = groupId;
                    info.resShortLabel = shortLabel;
                    entries.push(info);
                });
            }
        });
        return entries;
    },

    // Ordena / construye una secuencia aleatoria usando notas del acorde/tensiones, arpegio pivote (cualquier inversión) o elaboraciones jazz
    buildConnectedRandomIntervals: function (availableIntervals, numNotes, targetNextInterval = null) {
        if (availableIntervals.length === 0 || numNotes <= 0) return [];
        const rootCanonical = this.elements.rootNoteSelector.value || 'C';
        const oct = parseInt(this.elements.octaveSelect.value, 10) || 3;
        const chordInfo = this.getPhraseChordInfo();
        const chordDef = this.data.chordTonesAndTensions[chordInfo.quality] || this.data.chordTonesAndTensions['7'];
        const targetInfo = targetNextInterval ? this.buildNoteInfo(targetNextInterval, 'resolution', oct, rootCanonical) : null;
        const targetMidi = targetInfo ? targetInfo.midi : null;

        // 1) Elaboración melódica organizada (Laboratorio de Lenguaje de Jazz) respetando el orden métrico en 4/4:
        //    - Aproximación impar (1, 3, 5 notas): silencio inicial en t.1 para que la nota objetivo caiga en tiempo fuerte
        //    - Aproximación par (2, 4 notas): inicia en tiempo fuerte (t.1) para que la nota objetivo caiga en tiempo fuerte
        if (this.state.useMelodicElaborations && numNotes >= 1 && numNotes <= 5 && Math.random() < 0.4) {
            const patterns = this.data.jazzApproachPatterns[numNotes];
            if (patterns && patterns.length > 0) {
                const pat = patterns[Math.floor(Math.random() * patterns.length)];
                const aimMidi = targetMidi !== null
                    ? targetMidi
                    : this.buildNoteInfo(chordDef.chordTones[Math.floor(Math.random() * chordDef.chordTones.length)], 'random', oct, rootCanonical).midi;
                const elabNotes = this.buildApproachElaborationNotes(pat.ops, aimMidi, rootCanonical, chordDef.scaleSemitones);
                if (elabNotes && elabNotes.length === numNotes) {
                    const lastMidi = elabNotes[elabNotes.length - 1].midi;
                    const dist = targetMidi !== null ? Math.abs(lastMidi - targetMidi) : 1;
                    if (dist >= 1 && dist <= 5) {
                        const mapped = elabNotes.map(n => ({ interval: n.interval, explicitMidi: n.midi, isRest: false }));
                        const firstResLen = this.state.selectedResolutions.length > 0
                            ? (this.getResolutionById(this.state.selectedResolutions[0])?.formula.length || 0)
                            : 0;
                        if (numNotes % 2 === 1 && (1 + numNotes + firstResLen) <= 8) {
                            mapped.unshift({ interval: '1', octaveOffset: 0, isRest: true });
                        }
                        return mapped;
                    }
                }
            }
        }

        // 2) Arpegio Pivote desde cualquier inversión (Inv. 0, 1, 2 o 3)
        if (this.state.usePivotArpeggio && numNotes >= 3 && numNotes <= 4 && Math.random() < 0.55) {
            const pivotRes = this.buildBestPivotArpeggioNotes(rootCanonical, chordInfo.quality, oct, numNotes, null, targetMidi);
            if (pivotRes && pivotRes.notes.length === numNotes) {
                return pivotRes.notes.map(n => ({ interval: n.interval, explicitMidi: n.midi, isRest: false }));
            }
        }

        // 3) Notas del acorde + tensiones disponibles priorizando enlace de 1-2 semitonos (máx. 4ta justa)
        const harmonicPool = [...new Set([...chordDef.chordTones, ...chordDef.tensions])].filter(iv => availableIntervals.includes(iv));
        const pool = harmonicPool.length >= Math.min(numNotes, 3) ? [...harmonicPool] : [...availableIntervals];
        const result = [];

        let currentIdx = Math.floor(Math.random() * pool.length);
        result.push(pool.splice(currentIdx, 1)[0]);

        while (result.length < numNotes && pool.length > 0) {
            const lastSemi = this.data.intervalSemitones[result[result.length - 1]] ?? 0;
            const isLastBeforeTarget = targetNextInterval && result.length === numNotes - 1;
            const targetSemi = isLastBeforeTarget ? (this.data.intervalSemitones[targetNextInterval] ?? 0) : null;

            let filteredPool = pool;
            if (isLastBeforeTarget && targetSemi !== null) {
                // Prioridad 1: medio tono o tono (1..2 semitonos)
                const stepCandidates = pool.filter(iv => {
                    const d = Math.abs((this.data.intervalSemitones[iv] ?? -100) - targetSemi);
                    return d >= 1 && d <= 2;
                });
                // Prioridad 2: hasta 4ta justa (1..5 semitonos)
                const withinP4 = pool.filter(iv => {
                    const d = Math.abs((this.data.intervalSemitones[iv] ?? -100) - targetSemi);
                    return d >= 1 && d <= 5;
                });
                if (stepCandidates.length > 0) filteredPool = stepCandidates;
                else if (withinP4.length > 0) filteredPool = withinP4;
                else {
                    const nonMatching = pool.filter(iv => (this.data.intervalSemitones[iv] ?? -1) !== targetSemi);
                    if (nonMatching.length > 0) filteredPool = nonMatching;
                }
            }

            const scored = filteredPool.map((iv) => {
                const semi = this.data.intervalSemitones[iv] ?? 0;
                const distFromLast = Math.abs(semi - lastSemi);
                const distToTarget = targetSemi !== null ? Math.abs(semi - targetSemi) : 0;
                const score = this.scoreVoiceLeadingDistance(distFromLast) +
                    (targetSemi !== null ? this.scoreVoiceLeadingDistance(distToTarget) * 1.4 : 0);
                return { iv, score };
            });

            scored.sort((a, b) => a.score - b.score);
            const topK = scored.slice(0, Math.min(2, scored.length));
            const chosen = topK[Math.floor(Math.random() * topK.length)];
            result.push(chosen.iv);
            const removeIdx = pool.indexOf(chosen.iv);
            if (removeIdx !== -1) pool.splice(removeIdx, 1);
        }

        return result.map(interval => ({ interval, octaveOffset: 0, isRest: false }));
    },

    generateSequence: function () {
        this.stopPlayback();
        const scaleType = this.elements.scaleSelect.value;
        let availableIntervals = [];

        if (scaleType !== 'Custom' && this.data.scalesData[scaleType]) {
            availableIntervals = [...this.data.scalesData[scaleType]];
        } else {
            if (this.state.customScaleMode === 'formula') {
                availableIntervals = Array.from(this.state.customSelectedIntervals);
            } else {
                const rootNoteCanonical = this.elements.rootNoteSelector.value;
                const rootIndex = this.data.chromaticNotesCanonical.indexOf(rootNoteCanonical);
                this.state.customSelectedNotes.forEach(note => {
                    const noteIndex = this.data.chromaticNotesCanonical.indexOf(note);
                    const semitones = (noteIndex - rootIndex + 12) % 12;
                    const interval = Object.keys(this.data.intervalSemitones).find(
                        key => this.data.intervalSemitones[key] === semitones
                    );
                    if (interval) availableIntervals.push(interval);
                });
            }
        }

        if (availableIntervals.length === 0) {
            this.showMessage('Selecciona al menos una nota o intervalo en tu escala personalizada.', 'error');
            return;
        }

        const numNotes = parseInt(this.elements.numNotesSelect.value, 10);
        // Si ya hay resoluciones elegidas, enlazar la última nota aleatoria con el inicio de la primera resolución
        let firstResStart = null;
        if (this.state.selectedResolutions.length > 0) {
            const firstRes = this.getResolutionById(this.state.selectedResolutions[0]);
            if (firstRes && firstRes.formula.length > 0) {
                firstResStart = firstRes.formula[0];
            }
        }

        this.state.randomSequence = this.buildConnectedRandomIntervals(availableIntervals, numNotes, firstResStart);
        // Abrir Combinación Final y minimizar secciones inactivas
        this.focusWorkflowSection('combination');
        this.updateUI();
    },

    // =========================================================================
    // ACTUALIZACIÓN DE LA UI
    // =========================================================================
    updateUI: function () {
        this.updateResolutionsUI();
        this.updateResolutionInspectorUI();
        this.updateFinalCombinationUI();
        if (this.state.progressionBars.length > 0) {
            this.renderProgressionUI();
        }
    },

    updateResolutionsUI: function () {
        const rootNoteCanonical = this.elements.rootNoteSelector.value;
        this.elements.majorResolutionsPanel.innerHTML = '';
        this.elements.minorResolutionsPanel.innerHTML = '';

        const createButtons = (resolutions, parent) => {
            resolutions.forEach((resolution) => {
                const button = document.createElement('button');
                button.type = 'button';
                const isSelected = this.state.selectedResolutions.includes(resolution.id);
                const isInspected = this.state.activeResolutionId === resolution.id;
                button.className = `resolution-button${isSelected ? ' selected' : ''}${isInspected ? ' inspected' : ''}`;
                button.setAttribute('data-id', resolution.id);

                const noteNamesHtml = resolution.formula.map(interval =>
                    `<span class="note-name note-to-highlight">${this.getNoteName(rootNoteCanonical, interval)}</span>`
                ).join(' → ');

                const formulaPartsHtml = resolution.formula.map(interval =>
                    `<span class="formula-part">${interval}</span>`
                ).join(' ');

                button.innerHTML = `
                    <span>${resolution.name}</span>
                    <span class="resolution-description">(${formulaPartsHtml})<br/>(${noteNamesHtml})</span>
                `;
                parent.appendChild(button);
            });
        };

        createButtons(this.data.resolutionsMajor, this.elements.majorResolutionsPanel);
        createButtons(this.data.resolutionsMinor, this.elements.minorResolutionsPanel);
    },

    handleResolutionClick: async function (event) {
        const button = event.target.closest('.resolution-button');
        if (!button) return;
        const id = button.getAttribute('data-id');
        const resolution = this.getResolutionById(id);
        if (!resolution) return;

        this.stopPlayback();

        const changedActive = this.state.activeResolutionId !== id;
        this.state.activeResolutionId = id;
        if (changedActive) {
            this.state.activeFingeringIndex = 0;
        }

        const index = this.state.selectedResolutions.indexOf(id);
        if (index === -1) {
            this.state.selectedResolutions.push(id);
            this.updateUI();
            await this.playActiveResolution();
        } else {
            this.state.selectedResolutions.splice(index, 1);
            this.updateUI();
        }
    },

    handleFinalCombinationClick: function (event) {
        const removeBtn = event.target.closest('.note-remove-btn');
        const item = event.target.closest('.note-item');
        if (!item || item.classList.contains('note-empty')) return;

        const indexToAct = parseInt(item.getAttribute('data-index'), 10);
        if (Number.isNaN(indexToAct)) return;

        if (indexToAct < this.state.randomSequence.length) {
            if (removeBtn) {
                if (this.state.deleteMode === 'rest') {
                    // Modo "Cambiar por silencio": mantiene la posición rítmica como silencio
                    const curr = this.state.randomSequence[indexToAct];
                    if (typeof curr === 'string') {
                        this.state.randomSequence[indexToAct] = { interval: curr, isRest: true };
                    } else {
                        curr.isRest = true;
                    }
                } else {
                    // Modo "Correr frase": elimina la nota y desplaza las siguientes
                    this.state.randomSequence.splice(indexToAct, 1);
                }
            } else {
                // Clic directo en la nota alterna silencio / sonido
                const curr = this.state.randomSequence[indexToAct];
                if (typeof curr === 'string') {
                    this.state.randomSequence[indexToAct] = { interval: curr, isRest: true };
                } else {
                    curr.isRest = !curr.isRest;
                }
            }
            this.updateUI();
            return;
        }

        let currentLength = this.state.randomSequence.length;
        for (const id of this.state.selectedResolutions) {
            const resolution = this.getResolutionById(id);
            if (resolution) {
                const resolutionEndIndex = currentLength + resolution.formula.length;
                if (indexToAct >= currentLength && indexToAct < resolutionEndIndex) {
                    this.state.selectedResolutions = this.state.selectedResolutions.filter(resId => resId !== id);
                    break;
                }
                currentLength = resolutionEndIndex;
            }
        }
        this.updateUI();
    },

    updateFinalCombinationUI: function () {
        const listEl = this.elements.finalCombinationList;
        listEl.innerHTML = '';
        const entries = this.getCombinedSequenceEntries();
        const chordInfo = this.getPhraseChordInfo();

        // Mostrar acorde sobre el que está construida la frase
        if (this.elements.sequenceChordBadge) {
            this.elements.sequenceChordBadge.textContent = `Acorde: ${chordInfo.symbol}`;
        }

        // Sincronizar botones de octava de Combinación Final
        if (this.elements.sequenceOctaveButtons) {
            Array.from(this.elements.sequenceOctaveButtons.querySelectorAll('button')).forEach(btn => {
                const btnOct = parseInt(btn.getAttribute('data-octave'), 10);
                btn.classList.toggle('selected', btnOct === this.state.resolutionOctave);
            });
        }

        if (entries.length === 0) {
            listEl.innerHTML = '<span class="note-item note-empty">Vacío</span>';
        } else {
            entries.forEach((entry, index) => {
                const noteItem = document.createElement('div');
                const isRandom = entry.type === 'random';
                noteItem.className = `note-item ${isRandom ? 'type-random' : 'type-resolution'}${entry.isRest ? ' is-rest' : ''}`;
                noteItem.setAttribute('data-index', index);
                noteItem.title = isRandom
                    ? 'Clic para silenciar/activar esta nota · Clic en × para suprimirla'
                    : 'Clic para quitar esta resolución';

                if (isRandom) {
                    noteItem.innerHTML = `
                        <span class="note-item-content">
                            <span>${entry.isRest ? '𝄾' : entry.noteName}</span>
                            <span class="note-interval-tag">${entry.isRest ? 'Pausa' : entry.interval}</span>
                        </span>
                        <button type="button" class="note-remove-btn" title="Suprimir nota" aria-label="Suprimir nota">×</button>
                    `;
                } else {
                    noteItem.innerHTML = `
                        <span class="note-item-content">
                            <span>${entry.noteName}</span>
                            <span class="note-interval-tag">${entry.interval}</span>
                        </span>
                    `;
                }
                listEl.appendChild(noteItem);
            });
        }

        // Partitura de la secuencia combinada con cifrado del acorde
        this.renderVexFlowStaff(this.elements.sequenceStaffContainer, entries, {
            emptyText: 'Genera una secuencia o selecciona resoluciones para ver la partitura.',
            chordSymbol: entries.length > 0 ? chordInfo.symbol : null
        });

        // Mástil de guitarra y tablatura de la secuencia combinada
        this.updateSequenceFretboardUI(entries);
    },

    updateSequenceFretboardUI: function (entries) {
        const tabsEl = this.elements.sequenceFingeringTabs;
        const boardEl = this.elements.sequenceFretboardContainer;
        const tabEl = this.elements.sequenceTabContainer;
        if (!tabsEl || !boardEl || !tabEl) return;

        if (!entries || entries.length === 0) {
            this.state.sequenceFingerings = [];
            tabsEl.innerHTML = '';
            boardEl.innerHTML = '<p class="empty-hint" style="padding:0.85rem;">Genera una secuencia o selecciona resoluciones para ver su digitación en el mástil.</p>';
            tabEl.textContent = '';
            return;
        }

        const fingerings = this.computeGuitarFingerings(entries, { allowWiderSpan: true });
        this.state.sequenceFingerings = fingerings;
        if (this.state.sequenceFingeringIndex >= fingerings.length) {
            this.state.sequenceFingeringIndex = 0;
        }

        tabsEl.innerHTML = '';
        fingerings.forEach((fingering, idx) => {
            const tab = document.createElement('button');
            tab.type = 'button';
            tab.className = `fingering-tab${idx === this.state.sequenceFingeringIndex ? ' active' : ''}`;
            tab.textContent = `Pos. ${idx + 1} (Trastes ${fingering.minFret}–${fingering.maxFret})`;
            tab.addEventListener('click', () => {
                this.state.sequenceFingeringIndex = idx;
                this.renderSelectedSequenceFingering();
            });
            tabsEl.appendChild(tab);
        });

        this.renderSelectedSequenceFingering();
    },

    renderSelectedSequenceFingering: function () {
        const fingerings = this.state.sequenceFingerings;
        const activeIdx = this.state.sequenceFingeringIndex;

        Array.from(this.elements.sequenceFingeringTabs.children).forEach((tab, idx) => {
            tab.classList.toggle('active', idx === activeIdx);
        });

        const selected = fingerings[activeIdx];
        if (!selected) {
            this.elements.sequenceFretboardContainer.innerHTML =
                '<p class="empty-hint" style="padding:0.85rem;">Esta secuencia excede el rango del mástil en esta octava. Cambia la octava arriba.</p>';
            this.elements.sequenceTabContainer.textContent = '';
            return;
        }

        this.elements.sequenceFretboardContainer.innerHTML = this.renderFretboardSVG(selected);
        this.elements.sequenceTabContainer.textContent = this.renderGuitarTab(selected);

        this.elements.sequenceFretboardContainer.querySelectorAll('.fret-dot-group').forEach(group => {
            group.addEventListener('click', () => {
                const midi = parseInt(group.getAttribute('data-midi'), 10);
                if (!Number.isNaN(midi)) this.playSingleMidiNote(midi);
            });
        });
    },

    // =========================================================================
    // INSPECTOR DE RESOLUCIÓN: PARTITURA VEXFLOW + MÁSTIL + OCTAVAS COHERENTES
    // =========================================================================
    updateResolutionInspectorUI: function () {
        const resolution = this.getResolutionById(this.state.activeResolutionId) || this.data.resolutionsMajor[0];
        if (!resolution) return;

        // Actualizar botones de octava de la resolución
        Array.from(this.elements.resolutionOctaveButtons.querySelectorAll('button')).forEach(btn => {
            const btnOct = parseInt(btn.getAttribute('data-octave'), 10);
            btn.classList.toggle('selected', btnOct === this.state.resolutionOctave);
        });

        const rootCanonical = this.elements.rootNoteSelector.value || 'C';
        const rootDisplay = this.state.isFlatMode
            ? this.data.enharmonicNames[rootCanonical].flat
            : this.data.enharmonicNames[rootCanonical].sharp;

        const notesInfo = resolution.formula.map(
            interval => this.buildNoteInfo(interval, 'resolution', this.state.resolutionOctave)
        );
        const writtenOctaveLabel = this.state.resolutionOctave + 1;
        const noteNamesList = notesInfo.map(n => `${n.noteName}${n.writtenOctave}`).join(' → ');

        this.elements.activeResolutionTitle.textContent = `${resolution.name} en ${rootDisplay} (${resolution.type === 'major' ? 'Mayor' : 'Menor'})`;
        this.elements.activeResolutionMeta.textContent =
            `Fórmula: ${resolution.formula.join(' - ')} | Escrito (8vb): ${noteNamesList} (Suena octava ${this.state.resolutionOctave}, escrito octava ${writtenOctaveLabel})`;

        // 1. Partitura de la resolución con VexFlow (exactamente en la octava escrita de la guitarra)
        this.renderVexFlowStaff(this.elements.resolutionStaffContainer, notesInfo, {
            emptyText: 'Selecciona una resolución para ver su partitura.'
        });

        // 2. Calcular digitaciones EXACTAS para esa octava real en el mástil
        const fingerings = this.computeGuitarFingerings(notesInfo);
        this.state.currentFingerings = fingerings;
        if (this.state.activeFingeringIndex >= fingerings.length) {
            this.state.activeFingeringIndex = 0;
        }

        const tabsEl = this.elements.fingeringTabs;
        tabsEl.innerHTML = '';
        fingerings.forEach((fingering, idx) => {
            const tab = document.createElement('button');
            tab.type = 'button';
            tab.className = `fingering-tab${idx === this.state.activeFingeringIndex ? ' active' : ''}`;
            tab.textContent = `Pos. ${idx + 1} (Trastes ${fingering.minFret}–${fingering.maxFret})`;
            tab.addEventListener('click', () => {
                this.state.activeFingeringIndex = idx;
                this.renderSelectedFingering();
            });
            tabsEl.appendChild(tab);
        });

        this.renderSelectedFingering();
    },

    renderSelectedFingering: function () {
        const fingerings = this.state.currentFingerings;
        const activeIdx = this.state.activeFingeringIndex;

        Array.from(this.elements.fingeringTabs.children).forEach((tab, idx) => {
            tab.classList.toggle('active', idx === activeIdx);
        });

        const selected = fingerings[activeIdx];
        if (!selected) {
            this.elements.guitarFretboardContainer.innerHTML =
                '<p class="empty-hint" style="padding:1rem;">Esta tonalidad excede el rango del mástil en esta octava. Cambia la octava de la resolución arriba.</p>';
            this.elements.guitarTabContainer.textContent = '';
            return;
        }

        this.elements.guitarFretboardContainer.innerHTML = this.renderFretboardSVG(selected);
        this.elements.guitarTabContainer.textContent = this.renderGuitarTab(selected);

        this.elements.guitarFretboardContainer.querySelectorAll('.fret-dot-group').forEach(group => {
            group.addEventListener('click', () => {
                const midi = parseInt(group.getAttribute('data-midi'), 10);
                if (!Number.isNaN(midi)) {
                    this.playSingleMidiNote(midi);
                }
            });
        });
    },

    /**
     * Busca digitaciones ergonómicas (ventana de 4 trastes) respetando ESTRICTAMENTE
     * la octava real (midi) de la resolución, para coherencia total entre partitura y mástil.
     */
    computeGuitarFingerings: function (notesInfo, options = {}) {
        const strings = this.data.guitarStrings;
        const maxFretAllowed = 20;

        // Filtrar silencios manteniendo el stepIndex original para sincronización
        const playableNotes = (notesInfo || [])
            .map((n, origIdx) => ({ ...n, origIdx }))
            .filter(n => !n.isRest);

        // Verificar que todas las notas estén dentro del rango físico de la guitarra (E2=40 a C6=84)
        if (playableNotes.length === 0 || playableNotes.some(n => n.midi < 40 || n.midi > 84)) {
            return [];
        }

        const searchWithSpan = (maxSpan) => {
            const found = [];
            for (let startFret = 0; startFret <= 16; startFret++) {
                const endFret = Math.min(maxFretAllowed, startFret + maxSpan);
                const placements = [];
                let possible = true;

                for (let i = 0; i < playableNotes.length; i++) {
                    const note = playableNotes[i];
                    const candidates = [];
                    for (let s = 0; s < strings.length; s++) {
                        const fret = note.midi - strings[s].midi;
                        if (fret < 0 || fret > maxFretAllowed) continue;
                        const inWindow = (fret >= startFret && fret <= endFret) || (startFret === 0 && fret === 0);
                        if (inWindow) {
                            candidates.push({ stringIdx: s, fret });
                        }
                    }

                    if (candidates.length === 0) {
                        possible = false;
                        break;
                    }

                    if (placements.length > 0) {
                        const prev = placements[placements.length - 1];
                        candidates.sort((a, b) => {
                            const distA = Math.abs(a.stringIdx - prev.stringIdx) * 2.2 + Math.abs(a.fret - prev.fret);
                            const distB = Math.abs(b.stringIdx - prev.stringIdx) * 2.2 + Math.abs(b.fret - prev.fret);
                            return distA - distB;
                        });
                    } else {
                        candidates.sort((a, b) => Math.abs(a.stringIdx - 3) - Math.abs(b.stringIdx - 3));
                    }

                    const chosen = candidates[0];
                    placements.push({
                        stepIndex: note.origIdx,
                        stringIdx: chosen.stringIdx,
                        fret: chosen.fret,
                        interval: note.interval,
                        noteName: note.noteName,
                        midi: note.midi
                    });
                }

                if (possible) {
                    const frets = placements.map(p => p.fret);
                    const nonZero = frets.filter(f => f > 0);
                    const minNonZero = nonZero.length ? Math.min(...nonZero) : 0;
                    const maxFret = Math.max(...frets);
                    const span = maxFret - minNonZero;
                    if (span <= maxSpan) {
                        const signature = placements.map(p => `${p.stringIdx}:${p.fret}`).join('|');
                        found.push({
                            signature,
                            minFret: Math.min(...frets),
                            maxFret,
                            span,
                            placements
                        });
                    }
                }
            }
            return found;
        };

        let found = searchWithSpan(4);
        if (found.length === 0 && options.allowWiderSpan) {
            found = searchWithSpan(6);
        }

        const uniqueMap = new Map();
        found.forEach(item => {
            if (!uniqueMap.has(item.signature)) {
                uniqueMap.set(item.signature, item);
            }
        });

        const sorted = Array.from(uniqueMap.values()).sort((a, b) => {
            if (a.minFret !== b.minFret) return a.minFret - b.minFret;
            return a.span - b.span;
        });

        return sorted.slice(0, 6);
    },

    /**
     * Consolida silencios consecutivos en un rango [startPos, endPos) dentro de un compás de 4/4,
     * respetando estrictamente la técnica de escritura musical:
     * - Nunca cruzar la línea media imaginaria del compás (entre tiempo 2 y tiempo 3) con una blanca.
     * - Nunca cruzar el límite de pulso con una negra o corchea desplazada.
     * - Unir 2 corcheas dentro del mismo pulso en 1 silencio de negra, 2 negras en tiempos 1-2 o 3-4 en 1 blanca, etc.
     */
    buildConsolidatedRestsForRange: function (startPos, endPos, rhythmVal) {
        const rests = [];
        let pos = startPos;

        if (rhythmVal === '1') {
            // 4 tiempos de negra
            while (pos < endPos) {
                const rem = endPos - pos;
                if (pos === 0 && rem >= 4) { rests.push({ dur: 'wr', units: 4 }); pos += 4; }
                else if ((pos === 0 || pos === 2) && rem >= 2) { rests.push({ dur: 'hr', units: 2 }); pos += 2; }
                else { rests.push({ dur: 'qr', units: 1 }); pos += 1; }
            }
        } else if (rhythmVal === '0.25') {
            // 16 semicorcheas = 4 tiempos (pulso = 4, medio compás = 8)
            while (pos < endPos) {
                const rem = endPos - pos;
                if (pos === 0 && rem >= 16) { rests.push({ dur: 'wr', units: 16 }); pos += 16; }
                else if ((pos === 0 || pos === 8) && rem >= 8) { rests.push({ dur: 'hr', units: 8 }); pos += 8; }
                else if (pos % 4 === 0 && rem >= 4) { rests.push({ dur: 'qr', units: 4 }); pos += 4; }
                else if (pos % 2 === 0 && rem >= 2) { rests.push({ dur: '8r', units: 2 }); pos += 2; }
                else { rests.push({ dur: '16r', units: 1 }); pos += 1; }
            }
        } else if (rhythmVal === '0.333') {
            // 12 tresillos de corchea = 4 tiempos (pulso = 3, medio compás = 6)
            while (pos < endPos) {
                const rem = endPos - pos;
                if (pos === 0 && rem >= 12) { rests.push({ dur: 'wr', units: 12 }); pos += 12; }
                else if ((pos === 0 || pos === 6) && rem >= 6) { rests.push({ dur: 'hr', units: 6 }); pos += 6; }
                else if (pos % 3 === 0 && rem >= 3) { rests.push({ dur: 'qr', units: 3 }); pos += 3; }
                else { rests.push({ dur: '8r', units: 1, isTriplet: true }); pos += 1; }
            }
        } else {
            // Corchea / Corchea Swing: 8 corcheas = 4 tiempos (pulso = 2, medio compás = 4)
            while (pos < endPos) {
                const rem = endPos - pos;
                if (pos === 0 && rem >= 8) { rests.push({ dur: 'wr', units: 8 }); pos += 8; }
                else if ((pos === 0 || pos === 4) && rem >= 4) { rests.push({ dur: 'hr', units: 4 }); pos += 4; }
                else if (pos % 2 === 0 && rem >= 2) { rests.push({ dur: 'qr', units: 2 }); pos += 2; }
                else { rests.push({ dur: '8r', units: 1 }); pos += 1; }
            }
        }
        return rests;
    },

    // =========================================================================
    // RENDERIZADO PROFESIONAL DE PARTITURA CON VEXFLOW 4 (SIEMPRE EN 4/4)
    // =========================================================================
    renderVexFlowStaff: function (container, notesInfo, options = {}) {
        container.innerHTML = '';
        const emptyText = options.emptyText || 'Sin notas para mostrar.';

        if (!notesInfo || notesInfo.length === 0) {
            container.innerHTML = `<div style="color:#555;font-size:0.85rem;padding:1.5rem;text-align:center;">${emptyText}</div>`;
            return;
        }

        if (typeof Vex === 'undefined' || !Vex.Flow) {
            container.innerHTML = `<div style="color:#B91C1C;font-size:0.85rem;padding:1.5rem;text-align:center;">No se pudo cargar la librería musical VexFlow (verifica tu conexión a internet).</div>`;
            return;
        }

        const VF = Vex.Flow;
        const rhythmVal = this.elements.rhythmSelector ? this.elements.rhythmSelector.value : '0.5';
        const isTriplet = rhythmVal === '0.333';

        let vfDuration = '8';
        let unitsPerBar = 8;
        if (rhythmVal === '1') {
            vfDuration = 'q';
            unitsPerBar = 4;
        } else if (rhythmVal === '0.25') {
            vfDuration = '16';
            unitsPerBar = 16;
        } else if (isTriplet) {
            vfDuration = '8';
            unitsPerBar = 12;
        } else {
            vfDuration = '8';
            unitsPerBar = 8;
        }

        // Agrupar notas en compases estrictos de 4/4
        const bars = [];
        if (options.groupByBarIndex) {
            const barMap = new Map();
            notesInfo.forEach((n, globalIdx) => {
                const bIdx = n.barIndex ?? 0;
                if (!barMap.has(bIdx)) barMap.set(bIdx, []);
                barMap.get(bIdx).push({ note: n, globalIdx });
            });
            barMap.forEach((items) => {
                for (let i = 0; i < items.length; i += unitsPerBar) {
                    bars.push(items.slice(i, i + unitsPerBar));
                }
            });
        } else {
            for (let i = 0; i < notesInfo.length; i += unitsPerBar) {
                const slice = notesInfo.slice(i, i + unitsPerBar).map((note, k) => ({ note, globalIdx: i + k }));
                bars.push(slice);
            }
        }

        const labelMode = this.state.staffLabelMode || 'none';
        const hasChordHeader = Boolean(options.chordSymbol) || notesInfo.some(n => Boolean(n.chordSymbol));
        const barsPerSystem = 4;
        const systems = [];
        for (let i = 0; i < bars.length; i += barsPerSystem) {
            systems.push(bars.slice(i, i + barsPerSystem));
        }

        // Ancho por compás para lograr una lectura limpia de 4 compases por sistema (estilo Real Book)
        const baseBarWidth = labelMode === 'both' ? 270 : (labelMode === 'none' ? 235 : 250);
        const clefExtraWidth = 76;
        const maxBarsInAnySystem = Math.min(barsPerSystem, bars.length);
        const totalWidth = 32 + clefExtraWidth + maxBarsInAnySystem * baseBarWidth;

        const hasResolutionBrackets = notesInfo.some(n => Boolean(n.resGroupId));
        const systemTopPad = hasChordHeader ? 52 : 34;
        const systemHeight = (labelMode === 'none' ? 168 : 192) + (hasChordHeader ? 26 : 0) + (hasResolutionBrackets ? 30 : 0);
        const totalHeight = systems.length * systemHeight + 28;

        const renderer = new VF.Renderer(container, VF.Renderer.Backends.SVG);
        renderer.resize(totalWidth, totalHeight);
        const context = renderer.getContext();

        const indexedVfNotes = [];
        const systemAllVfNotes = new Map(); // sysIdx -> vfNotes[]
        const systemBottomLabels = new Map(); // sysIdx -> { vfNote, text, color }[]
        const resolutionBracketGroups = new Map(); // key: `${sysIdx}:${resGroupId}` -> { sysIdx, sysY, label, vfNotes: [] }
        let runningBarIndex = 0;

        systems.forEach((sysBars, sysIdx) => {
            const sysY = sysIdx * systemHeight + systemTopPad;
            let cursorX = 16;
            systemAllVfNotes.set(sysIdx, []);
            systemBottomLabels.set(sysIdx, []);

            sysBars.forEach((barItems, posInSys) => {
                const isFirstInSystem = posInSys === 0;
                const isFirstOverall = sysIdx === 0 && posInSys === 0;
                const isLastOverall = runningBarIndex === bars.length - 1;
                const staveWidth = baseBarWidth + (isFirstInSystem ? clefExtraWidth : 0);

                const stave = new VF.Stave(cursorX, sysY, staveWidth);
                if (isFirstInSystem) {
                    try {
                        stave.addClef('treble', 'default', '8vb');
                    } catch {
                        stave.addClef('treble');
                    }
                }
                if (isFirstOverall) {
                    stave.addTimeSignature('4/4');
                }
                if (isLastOverall) {
                    stave.setEndBarType(VF.Barline.type.END);
                }
                stave.setContext(context).draw();

                const accidentalState = {};
                const barChordSymbol = barItems[0]?.note?.chordSymbol || (isFirstOverall ? options.chordSymbol : null);

                // Dibujar el cifrado de acorde en una banda fija superior (sysY - 12) para evitar CUALQUIER solapamiento con notas agudas
                if (barChordSymbol) {
                    context.save();
                    context.setFont('Inter', 14, 'bold');
                    context.setFillStyle('#0F172A');
                    context.fillText(barChordSymbol, stave.getNoteStartX(), sysY - 12);
                    context.restore();
                }

                // Construir exactamente unitsPerBar slots (notas o silencios)
                const slots = [];
                for (let u = 0; u < unitsPerBar; u++) {
                    if (u < barItems.length && !barItems[u].note.isRest) {
                        slots.push({ isRest: false, note: barItems[u].note, globalIdx: barItems[u].globalIdx });
                    } else {
                        slots.push({
                            isRest: true,
                            globalIdx: u < barItems.length ? barItems[u].globalIdx : null
                        });
                    }
                }

                const barTickables = [];
                const barBeams = [];
                const barTuplets = [];
                const beamSegments = [];
                let currentBeamSegment = [];
                const tripletBeatGroups = [[], [], [], []];

                const flushBeamSegment = () => {
                    if (currentBeamSegment.length >= 2) {
                        beamSegments.push(currentBeamSegment);
                    }
                    currentBeamSegment = [];
                };

                let u = 0;
                while (u < unitsPerBar) {
                    if (!slots[u].isRest) {
                        const { note, globalIdx } = slots[u];
                        const key = `${note.letter.toLowerCase()}${note.accidental}/${note.writtenOctave}`;
                        const staveNote = new VF.StaveNote({
                            clef: 'treble',
                            keys: [key],
                            duration: vfDuration,
                            auto_stem: true
                        });

                        const isMarkedResolution = note.type === 'resolution' && Boolean(note.resGroupId);
                        if (isMarkedResolution) {
                            staveNote.setStyle({ fillStyle: '#0E7A3E', strokeStyle: '#0E7A3E' });
                            staveNote._isResolutionColor = true;
                        } else {
                            staveNote.setStyle({ fillStyle: '#0F172A', strokeStyle: '#0F172A' });
                            staveNote._isResolutionColor = false;
                        }

                        const pitchSlot = `${note.letter}/${note.writtenOctave}`;
                        const currentAcc = note.accidental || '';
                        const prevAcc = accidentalState[pitchSlot] || '';

                        if (currentAcc && currentAcc !== prevAcc) {
                            staveNote.addModifier(new VF.Accidental(currentAcc), 0);
                            accidentalState[pitchSlot] = currentAcc;
                        } else if (!currentAcc && prevAcc) {
                            staveNote.addModifier(new VF.Accidental('n'), 0);
                            accidentalState[pitchSlot] = '';
                        }

                        let labelText = '';
                        if (labelMode === 'notes') labelText = note.noteName;
                        else if (labelMode === 'formula') labelText = note.interval;
                        else if (labelMode === 'both') labelText = `${note.noteName} (${note.interval})`;

                        if (labelText) {
                            systemBottomLabels.get(sysIdx).push({
                                vfNote: staveNote,
                                text: labelText,
                                color: isMarkedResolution ? '#0E7A3E' : '#334155'
                            });
                        }

                        barTickables.push(staveNote);
                        indexedVfNotes.push({ vfNote: staveNote, globalIdx });
                        systemAllVfNotes.get(sysIdx).push(staveNote);

                        if (note.resGroupId) {
                            const brKey = `${sysIdx}:${note.resGroupId}`;
                            if (!resolutionBracketGroups.has(brKey)) {
                                resolutionBracketGroups.set(brKey, {
                                    sysIdx,
                                    sysY,
                                    label: note.resShortLabel || 'Res.',
                                    vfNotes: []
                                });
                            }
                            resolutionBracketGroups.get(brKey).vfNotes.push(staveNote);
                        }

                        if (isTriplet) {
                            tripletBeatGroups[Math.floor(u / 3)].push(staveNote);
                        } else if (vfDuration !== 'q') {
                            currentBeamSegment.push(staveNote);
                        }
                        u += 1;
                    } else {
                        flushBeamSegment();
                        const runStart = u;
                        while (u < unitsPerBar && slots[u].isRest) {
                            u += 1;
                        }
                        const runEnd = u;
                        const consolidated = this.buildConsolidatedRestsForRange(runStart, runEnd, rhythmVal);

                        let cursorPos = runStart;
                        consolidated.forEach((restObj) => {
                            const restNote = new VF.StaveNote({
                                clef: 'treble',
                                keys: ['b/4'],
                                duration: restObj.dur
                            });

                            barTickables.push(restNote);
                            if (isTriplet && restObj.isTriplet) {
                                tripletBeatGroups[Math.floor(cursorPos / 3)].push(restNote);
                            }
                            cursorPos += restObj.units;
                        });
                    }
                }
                flushBeamSegment();

                if (isTriplet) {
                    tripletBeatGroups.forEach(group => {
                        if (group.length === 3) {
                            barTuplets.push(new VF.Tuplet(group, { num_notes: 3, notes_occupied: 2 }));
                            if (group.every(n => !n.isRest())) {
                                barBeams.push(new VF.Beam(group));
                            }
                        }
                    });
                } else if (vfDuration !== 'q') {
                    const grp = vfDuration === '16'
                        ? [new VF.Fraction(4, 16)]
                        : [new VF.Fraction(2, 8)];
                    beamSegments.forEach(seg => {
                        barBeams.push(...VF.Beam.generateBeams(seg, { groups: grp }));
                    });
                }

                const voice = new VF.Voice({ num_beats: 4, beat_value: 4 }).setStrict(false);
                voice.addTickables(barTickables);

                const formatWidth = Math.max(120, stave.getNoteEndX() - stave.getNoteStartX() - 14);
                new VF.Formatter().joinVoices([voice]).format([voice], formatWidth);

                voice.draw(context, stave);
                barBeams.forEach(b => {
                    const beamNotes = typeof b.getNotes === 'function' ? b.getNotes() : [];
                    if (beamNotes.length > 0 && beamNotes.every(n => n._isResolutionColor)) {
                        b.setStyle({ fillStyle: '#0E7A3E', strokeStyle: '#0E7A3E' });
                    }
                    b.setContext(context).draw();
                });
                barTuplets.forEach(t => t.setContext(context).draw());

                cursorX += staveWidth;
                runningBarIndex += 1;
            });
        });

        // Calcular la línea inferior común por sistema para alinear perfectamente fórmulas/notas y corchetes
        const svgRoot = container.querySelector('svg');
        if (svgRoot) {
            const svgNS = 'http://www.w3.org/2000/svg';
            const systemBottomYMap = new Map();

            systems.forEach((_, sysIdx) => {
                const sysY = sysIdx * systemHeight + systemTopPad;
                let lowest = sysY + 102;
                (systemAllVfNotes.get(sysIdx) || []).forEach(n => {
                    const el = n.getSVGElement ? n.getSVGElement() : null;
                    if (el && typeof el.getBBox === 'function') {
                        try {
                            const box = el.getBBox();
                            if (box && Number.isFinite(box.y + box.height)) {
                                lowest = Math.max(lowest, box.y + box.height);
                            }
                        } catch {
                            // ignorar si está oculto
                        }
                    }
                });
                systemBottomYMap.set(sysIdx, lowest);
            });

            // 1. Dibujar etiquetas de fórmula/nota perfectamente alineadas en una sola línea horizontal por sistema
            if (labelMode !== 'none') {
                const labelsLayer = document.createElementNS(svgNS, 'g');
                labelsLayer.setAttribute('class', 'aligned-formula-labels-layer');

                systemBottomLabels.forEach((items, sysIdx) => {
                    if (!items.length) return;
                    const labelY = (systemBottomYMap.get(sysIdx) || 120) + 15;
                    items.forEach(({ vfNote, text, color }) => {
                        const x = vfNote.getAbsoluteX() + 5;
                        const textEl = document.createElementNS(svgNS, 'text');
                        textEl.setAttribute('x', String(x));
                        textEl.setAttribute('y', String(labelY));
                        textEl.setAttribute('text-anchor', 'middle');
                        textEl.setAttribute('font-family', 'Inter, Arial, sans-serif');
                        textEl.setAttribute('font-size', '10');
                        textEl.setAttribute('font-weight', '700');
                        textEl.setAttribute('fill', color);
                        textEl.textContent = text;
                        labelsLayer.appendChild(textEl);
                    });
                });

                svgRoot.appendChild(labelsLayer);
            }

            // 2. Dibujar corchetes de resolución perfectamente alineados por sistema debajo de las fórmulas
            if (resolutionBracketGroups.size > 0) {
                const bracketLayer = document.createElementNS(svgNS, 'g');
                bracketLayer.setAttribute('class', 'resolution-brackets-layer');

                resolutionBracketGroups.forEach(group => {
                    if (!group.vfNotes.length) return;
                    const firstNote = group.vfNotes[0];
                    const lastNote = group.vfNotes[group.vfNotes.length - 1];
                    const startX = firstNote.getAbsoluteX() - 4;
                    const endX = lastNote.getAbsoluteX() + 14;

                    const baseBottom = systemBottomYMap.get(group.sysIdx) || (group.sysY + 105);
                    const bracketY = labelMode !== 'none' ? baseBottom + 27 : baseBottom + 12;
                    const tickH = 6;

                    const path = document.createElementNS(svgNS, 'path');
                    path.setAttribute('d', `M ${startX} ${bracketY - tickH} L ${startX} ${bracketY} L ${endX} ${bracketY} L ${endX} ${bracketY - tickH}`);
                    path.setAttribute('fill', 'none');
                    path.setAttribute('stroke', '#0E7A3E');
                    path.setAttribute('stroke-width', '1.8');
                    path.setAttribute('stroke-linecap', 'round');
                    path.setAttribute('stroke-linejoin', 'round');
                    bracketLayer.appendChild(path);

                    const labelEl = document.createElementNS(svgNS, 'text');
                    labelEl.setAttribute('x', String((startX + endX) / 2));
                    labelEl.setAttribute('y', String(bracketY + 13));
                    labelEl.setAttribute('text-anchor', 'middle');
                    labelEl.setAttribute('font-family', 'Inter, Arial, sans-serif');
                    labelEl.setAttribute('font-size', '10.5');
                    labelEl.setAttribute('font-weight', '700');
                    labelEl.setAttribute('fill', '#0E7A3E');
                    labelEl.textContent = group.label;
                    bracketLayer.appendChild(labelEl);
                });

                svgRoot.appendChild(bracketLayer);
            }
        }

        indexedVfNotes.forEach(({ vfNote, globalIdx }) => {
            const svgEl = vfNote.getSVGElement ? vfNote.getSVGElement() : null;
            if (svgEl && globalIdx !== null) {
                svgEl.setAttribute('data-note-index', String(globalIdx));
            }
        });
    },

    // =========================================================================
    // RENDERIZADO SVG: MÁSTIL DE GUITARRA Y TABLATURA
    // =========================================================================
    renderFretboardSVG: function (fingering) {
        const totalFrets = Math.max(15, fingering.maxFret + 1);
        const leftMargin = 58; // Espacio amplio para etiqueta de cuerda + notas al aire (traste 0) sin solaparse
        const fretWidth = 46;
        const rightMargin = 20;
        const topMargin = 26;
        const stringSpacing = 24;
        const bottomMargin = 30;

        const width = leftMargin + totalFrets * fretWidth + rightMargin;
        const height = topMargin + 5 * stringSpacing + bottomMargin;
        const boardTop = topMargin;
        const boardBottom = topMargin + 5 * stringSpacing;

        let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Mástil de guitarra">`;
        svg += `<rect x="0" y="0" width="${width}" height="${height}" fill="#0E1821" rx="8"/>`;
        svg += `<rect x="${leftMargin}" y="${boardTop - 4}" width="${totalFrets * fretWidth}" height="${boardBottom - boardTop + 8}" fill="#2A1D17" rx="3"/>`;

        // Sombreado de la zona de la posición actual
        const zoneStartX = fingering.minFret === 0 ? leftMargin : leftMargin + (fingering.minFret - 1) * fretWidth;
        const zoneEndX = leftMargin + Math.max(fingering.maxFret, 1) * fretWidth;
        svg += `<rect x="${zoneStartX}" y="${boardTop - 4}" width="${Math.max(zoneEndX - zoneStartX, fretWidth)}" height="${boardBottom - boardTop + 8}" fill="rgba(52, 152, 219, 0.18)" stroke="rgba(93, 173, 226, 0.5)" stroke-width="1.2"/>`;

        // Inlays (marcadores de traste)
        const singleInlays = [3, 5, 7, 9, 15, 17, 19];
        const midY = (boardTop + boardBottom) / 2;
        for (let f = 1; f <= totalFrets; f++) {
            const cx = leftMargin + (f - 0.5) * fretWidth;
            if (singleInlays.includes(f)) {
                svg += `<circle cx="${cx}" cy="${midY}" r="4.5" fill="#6D5C54" opacity="0.65"/>`;
            } else if (f === 12) {
                svg += `<circle cx="${cx}" cy="${boardTop + stringSpacing * 1.5}" r="4.5" fill="#6D5C54" opacity="0.7"/>`;
                svg += `<circle cx="${cx}" cy="${boardTop + stringSpacing * 3.5}" r="4.5" fill="#6D5C54" opacity="0.7"/>`;
            }
        }

        // Cejuela (nut) y trastes
        svg += `<line x1="${leftMargin}" y1="${boardTop - 4}" x2="${leftMargin}" y2="${boardBottom + 4}" stroke="#E5E7EB" stroke-width="5"/>`;
        for (let f = 1; f <= totalFrets; f++) {
            const x = leftMargin + f * fretWidth;
            svg += `<line x1="${x}" y1="${boardTop - 4}" x2="${x}" y2="${boardBottom + 4}" stroke="#94A3B8" stroke-width="1.6"/>`;
            svg += `<text x="${x - fretWidth / 2}" y="${boardBottom + 21}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600" fill="#94A3B8">${f}</text>`;
        }
        svg += `<text x="38" y="${boardBottom + 21}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="11" font-weight="600" fill="#94A3B8">0</text>`;

        // 6 cuerdas (1ra aguda e arriba, 6ta grave E abajo)
        const thicknesses = [1.1, 1.4, 1.8, 2.2, 2.7, 3.3];
        this.data.guitarStrings.forEach((str, sIdx) => {
            const y = boardTop + sIdx * stringSpacing;
            svg += `<line x1="${leftMargin}" y1="${y}" x2="${leftMargin + totalFrets * fretWidth}" y2="${y}" stroke="#CBD5E1" stroke-width="${thicknesses[sIdx]}" opacity="0.85"/>`;
            svg += `<text x="14" y="${y + 4}" text-anchor="middle" font-family="Consolas, monospace" font-size="13" font-weight="700" fill="#E2E8F0">${str.name}</text>`;
        });

        // Agrupar notas repetidas en el mismo (cuerda, traste)
        const grouped = new Map();
        fingering.placements.forEach(p => {
            const key = `${p.stringIdx}:${p.fret}`;
            if (!grouped.has(key)) {
                grouped.set(key, { ...p, steps: [p.stepIndex] });
            } else {
                grouped.get(key).steps.push(p.stepIndex);
            }
        });

        grouped.forEach(dot => {
            const y = boardTop + dot.stringIdx * stringSpacing;
            const x = dot.fret === 0
                ? 38
                : leftMargin + (dot.fret - 0.5) * fretWidth;
            const isRoot = dot.interval === '1';
            const fill = isRoot ? '#E74C3C' : '#F39C12';
            const stepText = dot.steps.map(s => s + 1).join(',');
            const stepAttr = dot.steps.join(',');

            svg += `<g class="fret-dot-group" data-steps="${stepAttr}" data-midi="${dot.midi}">`;
            svg += `<circle cx="${x}" cy="${y}" r="10.5" fill="${fill}" stroke="#0C1821" stroke-width="2"/>`;
            svg += `<text x="${x}" y="${y + 3.8}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="${stepText.length > 2 ? 8 : 10}" font-weight="800" fill="#0C1821">${stepText}</text>`;
            svg += `<text x="${x}" y="${y - 12.5}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="9.5" font-weight="700" fill="#E2E8F0">${dot.noteName}</text>`;
            svg += `</g>`;
        });

        svg += `</svg>`;
        return svg;
    },

    renderGuitarTab: function (fingering) {
        const lines = this.data.guitarStrings.map(s => `${s.name}|-`);
        fingering.placements.forEach(p => {
            const fretStr = String(p.fret);
            const colWidth = Math.max(3, fretStr.length + 2);
            for (let s = 0; s < 6; s++) {
                if (s === p.stringIdx) {
                    lines[s] += fretStr + '-'.repeat(colWidth - fretStr.length);
                } else {
                    lines[s] += '-'.repeat(colWidth);
                }
            }
        });
        return lines.map(l => `${l}|`).join('\n');
    },

    // =========================================================================
    // REPRODUCCIÓN SINCRONIZADA (Tone.Transport + Tone.Draw)
    // =========================================================================
    getStepTimings: function (count, bpm, rhythmValue) {
        const beatSec = 60 / bpm;
        const steps = [];
        let currentTime = 0;

        for (let i = 0; i < count; i++) {
            let duration;
            if (rhythmValue === '0.5-swing') {
                duration = (i % 2 === 0) ? beatSec * (2 / 3) : beatSec * (1 / 3);
            } else {
                duration = beatSec * parseFloat(rhythmValue);
            }
            steps.push({ time: currentTime, duration });
            currentTime += duration;
        }
        return { steps, totalDuration: currentTime };
    },

    triggerChordForRoot: function (startTime, totalDuration, rootCanonical, qualityOrIsMinor) {
        if (!this.state.playBackingChord || !this.state.chordSynth) return;
        const rootIndex = this.data.chromaticNotesCanonical.indexOf(rootCanonical || 'C');
        const chordBaseMidi = 48 + rootIndex; // Octava 3 real
        let chordIntervals;
        if (typeof qualityOrIsMinor === 'string') {
            switch (qualityOrIsMinor) {
                case 'maj7': chordIntervals = [0, 4, 7, 11]; break;
                case 'm7':   chordIntervals = [0, 3, 7, 10]; break;
                case 'm7b5': chordIntervals = [0, 3, 6, 10]; break;
                case 'dim7': chordIntervals = [0, 3, 6, 9];  break;
                default:     chordIntervals = [0, 4, 7, 10]; break; // 7 dominante
            }
        } else {
            chordIntervals = qualityOrIsMinor ? [0, 3, 7, 10] : [0, 4, 7, 10];
        }
        const freqs = chordIntervals.map(semi => Tone.Midi(chordBaseMidi + semi).toFrequency());
        this.state.chordSynth.triggerAttackRelease(freqs, Math.max(0.45, totalDuration), startTime);
    },

    triggerBackingChord: function (startTime, totalDuration, isMinorContext) {
        const rootCanonical = this.elements.rootNoteSelector.value || 'C';
        this.triggerChordForRoot(startTime, totalDuration, rootCanonical, isMinorContext);
    },

    // Desplaza horizontalmente un contenedor con scroll para mantener centrada la nota activa
    scrollContainerToElement: function (container, targetEl) {
        if (!container || !targetEl) return;
        const containerRect = container.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();
        const targetCenterInContainer = (targetRect.left - containerRect.left) + container.scrollLeft + (targetRect.width / 2);
        const desiredScrollLeft = Math.max(0, targetCenterInContainer - container.clientWidth / 2);
        container.scrollTo({ left: desiredScrollLeft, behavior: 'smooth' });
    },

    playActiveResolution: async function () {
        const resolution = this.getResolutionById(this.state.activeResolutionId);
        if (!resolution) return;
        const notesInfo = resolution.formula.map(
            interval => this.buildNoteInfo(interval, 'resolution', this.state.resolutionOctave)
        );
        const resButton = document.querySelector(`.resolution-button[data-id="${resolution.id}"]`);
        const formulaEls = resButton ? Array.from(resButton.querySelectorAll('.formula-part')) : [];
        const noteNameEls = resButton ? Array.from(resButton.querySelectorAll('.note-to-highlight')) : [];

        this.elements.resolutionStaffContainer.scrollTo({ left: 0, behavior: 'auto' });

        await this.scheduleSequencePlayback(notesInfo, {
            isMinorContext: resolution.type === 'minor',
            allowLoop: false,
            skipCountIn: true,
            onStepHighlight: (idx, active) => {
                if (formulaEls[idx]) formulaEls[idx].classList.toggle('playing-note', active);
                if (noteNameEls[idx]) noteNameEls[idx].classList.toggle('playing-note', active);
                const staffEl = this.elements.resolutionStaffContainer.querySelector(`.vf-stavenote[data-note-index="${idx}"]`);
                if (staffEl) {
                    staffEl.classList.toggle('playing-svg', active);
                    if (active) this.scrollContainerToElement(this.elements.resolutionStaffContainer, staffEl);
                }
                this.elements.guitarFretboardContainer.querySelectorAll('.fret-dot-group').forEach(dot => {
                    const steps = (dot.getAttribute('data-steps') || '').split(',').map(Number);
                    if (steps.includes(idx)) {
                        dot.classList.toggle('playing-svg', active);
                        if (active) this.scrollContainerToElement(this.elements.guitarFretboardContainer, dot);
                    }
                });
            }
        });
    },

    playCombinedSequence: async function (isLoopRestart = false) {
        const entries = this.getCombinedSequenceEntries();
        if (entries.length === 0) {
            this.showMessage('No hay secuencia para reproducir.', 'error');
            return;
        }

        const chordInfo = this.getPhraseChordInfo();
        const badgeEls = Array.from(this.elements.finalCombinationList.querySelectorAll('.note-item'));

        // Volver al inicio de la partitura al comenzar la reproducción
        this.elements.sequenceStaffContainer.scrollTo({ left: 0, behavior: 'auto' });

        await this.scheduleSequencePlayback(entries, {
            isMinorContext: chordInfo.isMinor,
            allowLoop: this.state.isLooping,
            skipCountIn: isLoopRestart,
            onLoopRestart: () => this.playCombinedSequence(true),
            onStepHighlight: (idx, active) => {
                if (badgeEls[idx]) {
                    badgeEls[idx].classList.toggle('playing', active);
                }
                const staffEl = this.elements.sequenceStaffContainer.querySelector(`.vf-stavenote[data-note-index="${idx}"]`);
                if (staffEl) {
                    staffEl.classList.toggle('playing-svg', active);
                    if (active) {
                        this.scrollContainerToElement(this.elements.sequenceStaffContainer, staffEl);
                    }
                }
                this.elements.sequenceFretboardContainer.querySelectorAll('.fret-dot-group').forEach(dot => {
                    const steps = (dot.getAttribute('data-steps') || '').split(',').map(Number);
                    if (steps.includes(idx)) {
                        dot.classList.toggle('playing-svg', active);
                        if (active) {
                            this.scrollContainerToElement(this.elements.sequenceFretboardContainer, dot);
                        }
                    }
                });
            }
        });
    },

    // =========================================================================
    // PROGRESIÓN ARMÓNICA: 5 ESTILOS × 20 STANDARDS ESENCIALES
    // =========================================================================
    populateStandardsForStyle: function (styleKey, preserveId = null) {
        const list = this.data.standardsByStyle[styleKey] || this.data.standardsByStyle.blues;
        const select = this.elements.progressionSelect;
        if (!select) return;
        select.innerHTML = '';
        list.forEach(item => {
            const opt = document.createElement('option');
            opt.value = item.id;
            const origKeyDisplay = this.getDisplayNoteName(item.key || 'C');
            opt.textContent = `${item.name} [${origKeyDisplay}]`;
            select.appendChild(opt);
        });
        if (preserveId && list.some(s => s.id === preserveId)) {
            select.value = preserveId;
        }
    },

    updateProgressionKeySelector: function (selectedVal = 'original') {
        const select = this.elements.progressionKeySelect;
        if (!select) return;
        const standard = this.getSelectedStandard();
        const origKeyDisplay = this.getDisplayNoteName(standard?.key || 'C');

        select.innerHTML = '';
        const origOpt = document.createElement('option');
        origOpt.value = 'original';
        origOpt.textContent = `Original (${origKeyDisplay})`;
        select.appendChild(origOpt);

        this.data.chromaticNotesCanonical.forEach(canonical => {
            const opt = document.createElement('option');
            opt.value = canonical;
            opt.textContent = this.getDisplayNoteName(canonical);
            select.appendChild(opt);
        });

        select.value = selectedVal || 'original';
    },

    getActiveProgressionRootCanonical: function () {
        const standard = this.getSelectedStandard();
        const keySel = this.elements.progressionKeySelect ? this.elements.progressionKeySelect.value : 'original';
        if (keySel && keySel !== 'original') {
            return keySel;
        }
        return standard?.key || 'C';
    },

    parseProgressionChords: function (chordsStr) {
        return chordsStr.trim().split(/\s+/).map(token => {
            const [degStr, qual] = token.split(':');
            return { deg: parseInt(degStr, 10) || 0, qual: qual || '7' };
        });
    },

    getSelectedStandard: function () {
        const styleKey = this.elements.progressionStyleSelect?.value || 'blues';
        const list = this.data.standardsByStyle[styleKey] || this.data.standardsByStyle.blues;
        const selectedId = this.elements.progressionSelect?.value;
        return list.find(s => s.id === selectedId) || list[0];
    },

    createRestNote: function (barRootCanonical, barOct, barIdx) {
        const rest = this.buildNoteInfo('1', 'random', barOct, barRootCanonical);
        rest.isRest = true;
        rest.barIndex = barIdx;
        return rest;
    },

    getLastSoundingMidi: function (notes) {
        if (!notes || notes.length === 0) return null;
        for (let i = notes.length - 1; i >= 0; i--) {
            if (!notes[i].isRest && Number.isFinite(notes[i].midi)) {
                return notes[i].midi;
            }
        }
        return null;
    },

    // Construye un compás SIN resolución blues, usando Aproximaciones + Nota Objetivo en tiempo fuerte
    // (o Arpegio Pivote) para equilibrar el pasaje musical según el orden métrico en 4/4:
    // - 1 nota:  [𝄾 (t.1)] [aprox (1&)] -> [OBJETIVO (t.2)] + notas de cierre / 2da aprox.
    // - 2 notas: [aprox1 (t.1), aprox2 (1&)] -> [OBJETIVO (t.2)] + notas de cierre o 2da aprox. en t.3 -> Obj. en t.4
    // - 3 notas: [𝄾 (t.1)] [aprox1 (1&), aprox2 (t.2), aprox3 (2&)] -> [OBJETIVO (t.3)] + notas de cierre
    // - 4 notas: [aprox1..4 (t.1, 1&, t.2, 2&)] -> [OBJETIVO (t.3)] + notas de cierre
    // - 5 notas: [𝄾 (t.1)] [aprox1..5 (1&, t.2, 2&, t.3, 3&)] -> [OBJETIVO (t.4)] + nota de cierre opcional
    buildApproachTargetBarData: function (barDef, barIdx, targetNotes, barOct, prevBarEndMidi, baseRootIndex) {
        const barRootIndex = (baseRootIndex + barDef.deg) % 12;
        const barRootCanonical = this.data.chromaticNotesCanonical[barRootIndex];
        const barRootDisplay = this.getDisplayNoteName(barRootCanonical);
        const isMinor = ['m7', 'm7b5', 'dim7'].includes(barDef.qual);
        const chordSymbol = `${barRootDisplay}${barDef.qual}`;

        const chordDef = this.data.chordTonesAndTensions[barDef.qual] || this.data.chordTonesAndTensions['7'];
        const harmonicPool = [...chordDef.chordTones, ...chordDef.tensions];

        // Auxiliar para agregar notas de cierre ("tag notes") del acorde/tensiones con conducción suave
        const appendTagNotes = (currentNotes, maxTagCount) => {
            const added = [];
            for (let t = 0; t < maxTagCount && (currentNotes.length + added.length) < 8; t++) {
                const lastMidi = this.getLastSoundingMidi([...currentNotes, ...added]);
                const usedMidis = new Set([...currentNotes, ...added].filter(n => !n.isRest).map(n => n.midi));
                let cands = [];
                [barOct, barOct - 1, barOct + 1].forEach(o => {
                    if (o < 2 || o > 5) return;
                    harmonicPool.forEach(iv => {
                        const info = this.buildNoteInfo(iv, 'random', o, barRootCanonical);
                        if (info.midi >= 40 && info.midi <= 84 && info.midi !== lastMidi) {
                            cands.push(info);
                        }
                    });
                });
                const fresh = cands.filter(c => !usedMidis.has(c.midi));
                if (fresh.length > 0) cands = fresh;
                if (lastMidi !== null) {
                    cands.sort((a, b) => this.scoreVoiceLeadingDistance(Math.abs(a.midi - lastMidi)) - this.scoreVoiceLeadingDistance(Math.abs(b.midi - lastMidi)));
                }
                if (cands.length > 0) {
                    const chosen = cands[Math.floor(Math.random() * Math.min(2, cands.length))];
                    chosen.isRest = false;
                    added.push(chosen);
                }
            }
            return added;
        };

        // ~25% de los compases sin resolución usan Arpegio Pivote (Inv. 0..3) + notas de cierre para mayor variedad
        if (this.state.usePivotArpeggio && Math.random() < 0.25) {
            const pivotResult = this.buildBestPivotArpeggioNotes(
                barRootCanonical, barDef.qual, barOct, 4, prevBarEndMidi, null
            );
            if (pivotResult && pivotResult.notes.length === 4) {
                const extraCount = targetNotes >= 8 ? 3 : (targetNotes >= 6 ? 2 : 0);
                const notes = [...pivotResult.notes, ...appendTagNotes(pivotResult.notes, extraCount)];
                if (notes.length > 0) notes[0].chordSymbol = chordSymbol;
                notes.forEach(n => { n.barIndex = barIdx; });
                return {
                    barIndex: barIdx,
                    barDef,
                    barOct,
                    targetNotes,
                    rootCanonical: barRootCanonical,
                    quality: barDef.qual,
                    isMinor,
                    chordSymbol,
                    resolutionId: 'none',
                    resolutionName: 'Sin resolución',
                    phraseDevice: `Pivote Inv.${pivotResult.inv} (sin res.)`,
                    notes
                };
            }
        }

        // Elegir longitud de aproximación (1..5 notas) compatible con la densidad deseada del compás
        let candidateCounts;
        if (targetNotes <= 4) {
            candidateCounts = [2, 1, 3];
        } else if (targetNotes === 6) {
            candidateCounts = [3, 4, 2, 5];
        } else {
            candidateCounts = [4, 5, 3, 2];
        }
        // Rotar orden para variedad real entre compases
        const orderedCounts = [...candidateCounts].sort(() => Math.random() - 0.5);

        // Candidatos de Nota Objetivo (prioridad a notas del acorde 1, 3/b3, 5, 7/b7 y luego tensiones)
        const targetPool = [...chordDef.chordTones, ...chordDef.tensions.slice(0, 2)];
        const targetCandidates = [];
        [barOct, barOct + 1, barOct - 1].forEach(o => {
            if (o < 2 || o > 5) return;
            targetPool.forEach((iv, idx) => {
                const info = this.buildNoteInfo(iv, 'random', o, barRootCanonical);
                if (info.midi >= 43 && info.midi <= 81) {
                    const distPrev = prevBarEndMidi !== null ? Math.abs(info.midi - prevBarEndMidi) : 2;
                    // Priorizar notas del acorde y registro cercano al compás anterior
                    const chordBonus = idx < chordDef.chordTones.length ? 0 : 3;
                    targetCandidates.push({
                        info,
                        score: chordBonus + Math.abs(o - barOct) * 4 + (distPrev <= 5 ? distPrev * 0.6 : distPrev) + Math.random() * 2
                    });
                }
            });
        });
        targetCandidates.sort((a, b) => a.score - b.score);

        let builtNotes = null;
        let phraseDevice = 'Aproximación + Objetivo';

        for (const approachLen of orderedCounts) {
            const patterns = this.data.jazzApproachPatterns[approachLen];
            if (!patterns || patterns.length === 0) continue;
            const shuffledPats = [...patterns].sort(() => Math.random() - 0.5);

            for (const targetCand of targetCandidates.slice(0, 6)) {
                const targetNote = targetCand.info;
                for (const pat of shuffledPats) {
                    const elabNotes = this.buildApproachElaborationNotes(
                        pat.ops, targetNote.midi, barRootCanonical, chordDef.scaleSemitones
                    );
                    if (!elabNotes || elabNotes.length !== approachLen) continue;

                    // Validar enlace suave desde el compás anterior si la frase arranca en tiempo 1 (sin silencio previo)
                    const isOdd = (approachLen % 2 === 1);
                    if (!isOdd && prevBarEndMidi !== null) {
                        const entryDist = Math.abs(elabNotes[0].midi - prevBarEndMidi);
                        if (entryDist === 0 || entryDist > 5) continue;
                    }

                    const seq = [];
                    // Regla métrica: aproximación de longitud IMPAR (1, 3, 5) inicia en contratiempo (1&) con silencio en t.1
                    // para que la Nota Objetivo caiga exactamente en tiempo fuerte (t.2, t.3 o t.4)
                    if (isOdd) {
                        seq.push(this.createRestNote(barRootCanonical, barOct, barIdx));
                    }
                    seq.push(...elabNotes);
                    targetNote.isRest = false;
                    seq.push(targetNote);

                    const targetBeat = Math.floor((seq.length - 1) / 2) + 1; // t.2, t.3 o t.4

                    // Si es aproximación de 2 notas (target en t.2) y el compás pide 6-8 notas,
                    // podemos encadenar una 2da aproximación de 2 notas en t.3 -> Objetivo #2 en t.4 (Ejercicio #4 del PDF)
                    if (approachLen === 2 && targetNotes >= 6 && Math.random() < 0.5) {
                        // Slot 3 (2&): silencio o nota de paso del acorde
                        if (targetNotes >= 8) {
                            seq.push(...appendTagNotes(seq, 1));
                        } else {
                            seq.push(this.createRestNote(barRootCanonical, barOct, barIdx));
                        }
                        // Slots 4-5 (t.3, 3&) -> Objetivo #2 en slot 6 (t.4)
                        const secondTarget = targetCandidates.find(c => c.info.midi !== targetNote.midi && Math.abs(c.info.midi - targetNote.midi) <= 7)?.info;
                        if (secondTarget) {
                            const pat2 = this.data.jazzApproachPatterns[2][Math.floor(Math.random() * this.data.jazzApproachPatterns[2].length)];
                            const elab2 = this.buildApproachElaborationNotes(pat2.ops, secondTarget.midi, barRootCanonical, chordDef.scaleSemitones);
                            if (elab2 && elab2.length === 2) {
                                seq.push(...elab2);
                                secondTarget.isRest = false;
                                seq.push(secondTarget);
                                if (targetNotes >= 8 && seq.length < 8) {
                                    seq.push(...appendTagNotes(seq, 1));
                                }
                                builtNotes = seq;
                                phraseDevice = `Doble Aprox. (${pat.name} → ${targetNote.interval} t.2 / ${secondTarget.interval} t.4)`;
                                break;
                            }
                        }
                    }

                    // Notas de cierre ("tag notes") tras la Nota Objetivo sin pasarse de 8 corcheas (4/4 estricto)
                    const remainingSlots = Math.max(0, Math.min(8, targetNotes) - seq.length);
                    const maxTags = approachLen === 5
                        ? (targetNotes >= 8 ? 1 : 0)
                        : Math.min(remainingSlots, approachLen >= 3 ? 2 : 3);
                    if (maxTags > 0) {
                        seq.push(...appendTagNotes(seq, maxTags));
                    }

                    builtNotes = seq;
                    phraseDevice = `Aprox. ${approachLen}n (${pat.name}) → Obj. ${targetNote.interval} (t.${targetBeat})`;
                    break;
                }
                if (builtNotes) break;
            }
            if (builtNotes) break;
        }

        // Respaldo melódico limpio si ningún patrón encajó en rango de guitarra
        if (!builtNotes) {
            const seed = targetCandidates[0]?.info || this.buildNoteInfo('3', 'random', barOct, barRootCanonical);
            seed.isRest = false;
            builtNotes = [seed, ...appendTagNotes([seed], Math.max(2, Math.min(5, targetNotes - 1)))];
            phraseDevice = 'Acorde + Tensiones (sin res.)';
        }

        if (builtNotes.length > 0) {
            builtNotes[0].chordSymbol = chordSymbol;
        }
        builtNotes.forEach(n => { n.barIndex = barIdx; });

        return {
            barIndex: barIdx,
            barDef,
            barOct,
            targetNotes,
            rootCanonical: barRootCanonical,
            quality: barDef.qual,
            isMinor,
            chordSymbol,
            resolutionId: 'none',
            resolutionName: 'Sin resolución',
            phraseDevice,
            notes: builtNotes
        };
    },

    // Construye un compás individual con:
    // - Si chosenRes es null/'none': compás equilibrado de Aproximación + Nota Objetivo (en tiempo fuerte) o Arpegio Pivote
    // - Si chosenRes es una resolución blues: enlace con Elaboraciones Jazz (en su orden métrico correcto), Arpegio Pivote o Acorde+Tensiones
    // - Entrada y salida de la resolución con prioridad a tono/medio tono (1-2 semitonos) o silencio, máx. 4ta justa (5)
    buildProgressionBarData: function (barDef, barIdx, targetNotes, barOct, chosenRes, prevBarEndMidi, baseRootIndex) {
        if (!chosenRes || chosenRes === 'none') {
            return this.buildApproachTargetBarData(barDef, barIdx, targetNotes, barOct, prevBarEndMidi, baseRootIndex);
        }

        const barRootIndex = (baseRootIndex + barDef.deg) % 12;
        const barRootCanonical = this.data.chromaticNotesCanonical[barRootIndex];
        const barRootDisplay = this.getDisplayNoteName(barRootCanonical);
        const isMinor = ['m7', 'm7b5', 'dim7'].includes(barDef.qual);
        const chordSymbol = `${barRootDisplay}${barDef.qual}`;

        const chordDef = this.data.chordTonesAndTensions[barDef.qual] || this.data.chordTonesAndTensions['7'];
        const harmonicPool = [...chordDef.chordTones, ...chordDef.tensions];

        const effectiveTarget = Math.max(targetNotes, chosenRes.formula.length);
        const approachCount = Math.max(0, effectiveTarget - chosenRes.formula.length);

        const resGroupId = `prog-bar-${barIdx}-${chosenRes.id}`;
        const resShortLabel = chosenRes.shortLabel || chosenRes.name;
        const resNotes = chosenRes.formula.map(iv => {
            const n = this.buildNoteInfo(iv, 'resolution', barOct, barRootCanonical);
            n.isRest = false;
            n.resGroupId = resGroupId;
            n.resShortLabel = resShortLabel;
            return n;
        });

        const resStartMidi = resNotes[0].midi;
        const resMidiSet = new Set(resNotes.map(n => n.midi));
        let approachNotes = [];
        let phraseDevice = 'Acorde + Tensiones';

        // Elegir recurso melódico con variedad: Elaboración Jazz, Arpegio Pivote (cualquier inversión) o Acorde+Tensiones
        const deviceOrder = [];
        if (this.state.useMelodicElaborations && approachCount >= 1 && approachCount <= 5) deviceOrder.push('elaboration');
        if (this.state.usePivotArpeggio && approachCount >= 3) deviceOrder.push('pivot');
        deviceOrder.push('harmonic');

        // Rotar según azar para lograr variedad real entre compases
        const roll = Math.random();
        const tryFirst = (deviceOrder.includes('elaboration') && roll < 0.36)
            ? 'elaboration'
            : (deviceOrder.includes('pivot') && roll < 0.72)
                ? 'pivot'
                : 'harmonic';

        // Opción A: Elaboraciones Melódicas Organizadas respetando su orden métrico en 4/4
        if (tryFirst === 'elaboration' && this.state.useMelodicElaborations && approachCount >= 1 && approachCount <= 5) {
            // Si approachCount es impar (1 o 3) y cabe un silencio inicial en t.1, la resolución aterriza en tiempo fuerte
            const needsLeadingRest = (approachCount % 2 === 1) && (1 + approachCount + resNotes.length <= 8);
            const patterns = this.data.jazzApproachPatterns[approachCount];
            if (patterns && patterns.length > 0) {
                const shuffled = [...patterns].sort(() => Math.random() - 0.5);
                for (const pat of shuffled) {
                    const elabNotes = this.buildApproachElaborationNotes(pat.ops, resStartMidi, barRootCanonical, chordDef.scaleSemitones);
                    if (!elabNotes || elabNotes.length !== approachCount) continue;
                    const firstDist = prevBarEndMidi !== null ? Math.abs(elabNotes[0].midi - prevBarEndMidi) : 2;
                    const lastDist = Math.abs(elabNotes[elabNotes.length - 1].midi - resStartMidi);
                    if (lastDist >= 1 && lastDist <= 5 && (needsLeadingRest || prevBarEndMidi === null || firstDist <= 5)) {
                        approachNotes = needsLeadingRest
                            ? [this.createRestNote(barRootCanonical, barOct, barIdx), ...elabNotes]
                            : elabNotes;
                        const landBeat = Math.floor(approachNotes.length / 2) + 1;
                        phraseDevice = `Aprox. ${approachCount}n (${pat.name}) → Res. (t.${landBeat})`;
                        break;
                    }
                }
            }
        }

        // Opción B: Arpegio Pivote desde cualquier inversión (Inv. 0, 1, 2 o 3)
        if (approachNotes.length === 0 && (tryFirst === 'pivot' || (this.state.usePivotArpeggio && approachCount >= 3 && Math.random() < 0.35))) {
            const pivotResult = this.buildBestPivotArpeggioNotes(
                barRootCanonical, barDef.qual, barOct, approachCount, prevBarEndMidi, resStartMidi
            );
            if (pivotResult) {
                approachNotes = pivotResult.notes;
                phraseDevice = `Pivote Inv.${pivotResult.inv}`;
            }
        }

        // Opción C (o completar notas restantes): Notas del acorde + tensiones disponibles con prioridad 1-2 semitonos (máx. 4ta justa)
        for (let i = approachNotes.length; i < approachCount; i++) {
            const isFirstInBar = i === 0;
            const isLastApproach = i === approachCount - 1;
            const prevMidi = approachNotes.length > 0
                ? approachNotes[approachNotes.length - 1].midi
                : prevBarEndMidi;
            const anchorMidi = prevMidi !== null ? prevMidi : resStartMidi;

            const octavesToCheck = (isFirstInBar || isLastApproach) ? [barOct, barOct - 1, barOct + 1] : [barOct];
            let candidates = [];
            octavesToCheck.forEach(o => {
                if (o < 2 || o > 5) return;
                harmonicPool.forEach(iv => {
                    const info = this.buildNoteInfo(iv, 'random', o, barRootCanonical);
                    if (info.midi >= 40 && info.midi <= 84) {
                        candidates.push(info);
                    }
                });
            });

            // Salida de la resolución anterior (1ra nota del compás): prioridad 1-2 semitonos, máx. 4ta justa (5)
            if (isFirstInBar && prevBarEndMidi !== null) {
                const stepExit = candidates.filter(c => {
                    const d = Math.abs(c.midi - prevBarEndMidi);
                    return d >= 1 && d <= 2;
                });
                const p4Exit = candidates.filter(c => {
                    const d = Math.abs(c.midi - prevBarEndMidi);
                    return d >= 1 && d <= 5;
                });
                if (stepExit.length > 0) candidates = stepExit;
                else if (p4Exit.length > 0) candidates = p4Exit;
            }

            // Evitar repetir la nota anterior inmediata
            if (prevMidi !== null) {
                const noRepeatPrev = candidates.filter(c => c.midi !== prevMidi);
                if (noRepeatPrev.length > 0) candidates = noRepeatPrev;
            }

            // Entrada a la resolución (última nota aleatoria): prioridad 1-2 semitonos, máx. 4ta justa (5), sin repetir
            if (isLastApproach) {
                const stepEntry = candidates.filter(c => {
                    const d = Math.abs(c.midi - resStartMidi);
                    return d >= 1 && d <= 2;
                });
                const p4Entry = candidates.filter(c => {
                    const d = Math.abs(c.midi - resStartMidi);
                    return d >= 1 && d <= 5;
                });
                if (stepEntry.length > 0) candidates = stepEntry;
                else if (p4Entry.length > 0) candidates = p4Entry;
                else {
                    const noRepeatResStart = candidates.filter(c => c.midi !== resStartMidi);
                    if (noRepeatResStart.length > 0) candidates = noRepeatResStart;
                }
            }

            // Evitar repetir notas ya usadas en la resolución o en la misma frase aleatoria
            const usedApproachMidis = new Set(approachNotes.map(n => n.midi));
            const freshCandidates = candidates.filter(c => !resMidiSet.has(c.midi) && !usedApproachMidis.has(c.midi));
            if (freshCandidates.length > 0) {
                candidates = freshCandidates;
            } else {
                const noApproachDup = candidates.filter(c => !usedApproachMidis.has(c.midi));
                if (noApproachDup.length > 0) candidates = noApproachDup;
            }

            candidates.sort((a, b) => {
                const sA = this.scoreVoiceLeadingDistance(Math.abs(a.midi - anchorMidi)) +
                    (isLastApproach ? this.scoreVoiceLeadingDistance(Math.abs(a.midi - resStartMidi)) * 1.45 : 0);
                const sB = this.scoreVoiceLeadingDistance(Math.abs(b.midi - anchorMidi)) +
                    (isLastApproach ? this.scoreVoiceLeadingDistance(Math.abs(b.midi - resStartMidi)) * 1.45 : 0);
                return sA - sB;
            });

            const pickRange = (isFirstInBar && prevBarEndMidi !== null) ? 1 : Math.min(2, candidates.length);
            const chosen = candidates[Math.floor(Math.random() * pickRange)];
            chosen.isRest = false;
            approachNotes.push(chosen);
        }

        const notes = [...approachNotes, ...resNotes];
        if (notes.length > 0) {
            notes[0].chordSymbol = chordSymbol;
        }
        notes.forEach(n => { n.barIndex = barIdx; });

        return {
            barIndex: barIdx,
            barDef,
            barOct,
            targetNotes: effectiveTarget,
            rootCanonical: barRootCanonical,
            quality: barDef.qual,
            isMinor,
            chordSymbol,
            resolutionId: chosenRes.id,
            resolutionName: chosenRes.shortLabel || chosenRes.name,
            phraseDevice,
            notes
        };
    },

    applyStandardBpm: function (standard) {
        if (!standard || !standard.bpm) return;
        const clampedBpm = Math.max(40, Math.min(240, standard.bpm));
        if (this.elements.bpmInput) {
            this.elements.bpmInput.value = String(clampedBpm);
        }
        if (this.elements.bpmValue) {
            this.elements.bpmValue.textContent = String(clampedBpm);
        }
        if (typeof Tone !== 'undefined' && Tone.Transport) {
            Tone.Transport.bpm.value = clampedBpm;
        }
    },

    generateProgression: function (options = {}) {
        this.stopPlayback();
        const standard = this.getSelectedStandard();
        if (options.customBpm) {
            this.applyStandardBpm({ bpm: options.customBpm });
        } else {
            this.applyStandardBpm(standard);
        }
        const focusResolutionIds = Array.isArray(options.focusResolutionIds) && options.focusResolutionIds.length > 0
            ? options.focusResolutionIds
            : null;
        const densitySetting = this.elements.progressionDensity.value || 'random';
        const template = this.parseProgressionChords(standard.chords);

        // Usar tonalidad original del standard (o la elegida en el selector de tono de la progresión)
        const baseRootCanonical = this.getActiveProgressionRootCanonical();
        const baseRootIndex = this.data.chromaticNotesCanonical.indexOf(baseRootCanonical);
        const baseOct = this.state.progressionOctave || 3;
        this.syncProgressionOctaveButtons();

        let prevBarEndMidi = null;
        let prevDensity = null;
        const recentResIds = [];
        const resUsageCount = new Map();

        // Plan equilibrado de resoluciones: NO colocar resolución blues en todos los compases.
        // Alternar ~45-50% compases con Resolución Blues y ~50-55% compases con Aproximaciones + Nota Objetivo / Pivote
        // para equilibrar el discurso musical y dar respiración al pasaje.
        const totalBars = template.length;
        const useResolutionPlan = new Array(totalBars).fill(false);
        let consecutiveRes = 0;
        let consecutiveNonRes = 0;
        const startWithRes = Math.random() < 0.35;

        for (let i = 0; i < totalBars; i++) {
            const isCadentialBar = (i === totalBars - 1) || ((i + 1) % 4 === 0);
            let wantRes;
            if (i === 0) {
                wantRes = startWithRes;
            } else if (consecutiveRes >= 2) {
                wantRes = false;
            } else if (consecutiveNonRes >= 2) {
                wantRes = true;
            } else if (isCadentialBar) {
                wantRes = Math.random() < 0.72;
            } else {
                wantRes = Math.random() < 0.42;
            }
            useResolutionPlan[i] = wantRes;
            if (wantRes) {
                consecutiveRes++;
                consecutiveNonRes = 0;
            } else {
                consecutiveNonRes++;
                consecutiveRes = 0;
            }
        }
        // Garantizar al menos 1 compás con resolución y 1 compás sin resolución (aproximación/pivote)
        if (!useResolutionPlan.some(Boolean) && totalBars > 0) {
            useResolutionPlan[totalBars - 1] = true;
        }
        if (useResolutionPlan.every(Boolean) && totalBars > 1) {
            useResolutionPlan[0] = false;
        }

        const bars = template.map((barDef, barIdx) => {
            const barRootIndex = (baseRootIndex + barDef.deg) % 12;
            const isMinor = ['m7', 'm7b5', 'dim7'].includes(barDef.qual);

            // Cantidad de notas del compás (4, 6, 8 o aleatorio variado)
            let targetNotesPerBar;
            if (densitySetting === 'random') {
                const options = [4, 6, 8].filter(n => n !== prevDensity);
                targetNotesPerBar = options[Math.floor(Math.random() * options.length)];
                prevDensity = targetNotesPerBar;
            } else {
                targetNotesPerBar = parseInt(densitySetting, 10) || 6;
            }

            // Elegir octava del compás más cercana a la nota final del compás anterior
            let barOct = baseOct;
            if (prevBarEndMidi !== null) {
                const candidateOcts = [baseOct - 1, baseOct, baseOct + 1].filter(o => o >= 2 && o <= 5);
                candidateOcts.sort((a, b) => {
                    const midiA = (a + 1) * 12 + barRootIndex + 4;
                    const midiB = (b + 1) * 12 + barRootIndex + 4;
                    return Math.abs(midiA - prevBarEndMidi) - Math.abs(midiB - prevBarEndMidi);
                });
                barOct = candidateOcts[0];
            }

            let chosenRes = null;
            if (useResolutionPlan[barIdx]) {
                // Seleccionar resolución priorizando MÁXIMA VARIEDAD (o las resoluciones foco si viene del Plan de Trabajo)
                const fullPool = isMinor ? this.data.resolutionsMinor : this.data.resolutionsMajor;
                const focusedPool = focusResolutionIds
                    ? fullPool.filter(r => focusResolutionIds.includes(r.id))
                    : [];
                const basePool = focusedPool.length > 0 ? focusedPool : fullPool;
                let resPool = basePool.filter(r => r.formula.length <= targetNotesPerBar);
                if (resPool.length === 0) resPool = basePool;

                const notRecent = resPool.filter(r => !recentResIds.includes(r.id));
                const varietyPool = notRecent.length > 0 ? notRecent : resPool;

                // Ordenar por menor número de usos previos y elegir aleatoriamente entre las menos usadas
                varietyPool.sort((a, b) => (resUsageCount.get(a.id) || 0) - (resUsageCount.get(b.id) || 0));
                const minCount = resUsageCount.get(varietyPool[0].id) || 0;
                const leastUsed = varietyPool.filter(r => (resUsageCount.get(r.id) || 0) === minCount);
                chosenRes = leastUsed[Math.floor(Math.random() * leastUsed.length)];

                resUsageCount.set(chosenRes.id, (resUsageCount.get(chosenRes.id) || 0) + 1);
                recentResIds.push(chosenRes.id);
                if (recentResIds.length > 2) recentResIds.shift();
            }

            const barData = this.buildProgressionBarData(
                barDef, barIdx, targetNotesPerBar, barOct, chosenRes, prevBarEndMidi, baseRootIndex
            );
            const lastMidi = this.getLastSoundingMidi(barData.notes);
            if (lastMidi !== null) {
                prevBarEndMidi = lastMidi;
            }
            return barData;
        });

        this.state.progressionBars = bars;
        this.renderProgressionUI();
    },

    updateSingleProgressionBar: function (barIdx, newOctave, newResolutionId) {
        const bars = this.state.progressionBars;
        const bar = bars[barIdx];
        if (!bar) return;

        const baseRootCanonical = this.getActiveProgressionRootCanonical();
        const baseRootIndex = this.data.chromaticNotesCanonical.indexOf(baseRootCanonical);
        const clampedOct = Math.max(2, Math.min(5, newOctave));
        const chosenRes = newResolutionId === 'none'
            ? null
            : (this.getResolutionById(newResolutionId) ||
                (bar.isMinor ? this.data.resolutionsMinor[0] : this.data.resolutionsMajor[0]));
        const prevBar = barIdx > 0 ? bars[barIdx - 1] : null;
        const prevBarEndMidi = prevBar ? this.getLastSoundingMidi(prevBar.notes) : null;

        bars[barIdx] = this.buildProgressionBarData(
            bar.barDef,
            barIdx,
            bar.targetNotes || 6,
            clampedOct,
            chosenRes,
            prevBarEndMidi,
            baseRootIndex
        );
        this.renderProgressionUI();
    },

    renderProgressionUI: function () {
        const gridEl = this.elements.progressionBarsGrid;
        const staffEl = this.elements.progressionStaffContainer;
        const bars = this.state.progressionBars;

        if (!bars || bars.length === 0) {
            gridEl.innerHTML = '<span class="empty-hint">Pulsa "Generar Progresión" para crear frases aleatorias y resoluciones coherentes con cada acorde.</span>';
            staffEl.innerHTML = '';
            return;
        }

        gridEl.innerHTML = '';
        const allNotes = [];
        bars.forEach((bar) => {
            const barGlobalOffset = allNotes.length;
            bar._globalOffset = barGlobalOffset;

            bar.notes.forEach((n, i) => {
                n.barIndex = bar.barIndex;
                n.chordSymbol = i === 0 ? bar.chordSymbol : null;
            });
            allNotes.push(...bar.notes);

            const card = document.createElement('div');
            card.className = 'progression-bar-card';
            card.setAttribute('data-bar-index', String(bar.barIndex));

            const header = document.createElement('div');
            header.className = 'bar-card-header';
            header.innerHTML = `
                <span class="bar-number">Compás ${bar.barIndex + 1} (4/4)</span>
                <span class="bar-chord">${bar.chordSymbol}</span>
            `;
            header.title = 'Clic para escuchar este compás y verlo iluminado en la partitura';
            header.addEventListener('click', () => this.playSingleProgressionBar(bar));

            // Controles individuales por compás: cambiar octava y cambiar tipo de resolución
            const editRow = document.createElement('div');
            editRow.className = 'bar-edit-row';

            const octControls = document.createElement('div');
            octControls.className = 'bar-oct-controls';
            const octDownBtn = document.createElement('button');
            octDownBtn.type = 'button';
            octDownBtn.className = 'bar-mini-btn';
            octDownBtn.textContent = '−8';
            octDownBtn.title = 'Bajar una octava solo este compás';
            octDownBtn.addEventListener('click', (ev) => {
                ev.stopPropagation();
                this.updateSingleProgressionBar(bar.barIndex, (bar.barOct || 3) - 1, bar.resolutionId);
            });

            const octLbl = document.createElement('span');
            octLbl.className = 'bar-oct-label';
            octLbl.textContent = `8v:${bar.barOct || 3}`;

            const octUpBtn = document.createElement('button');
            octUpBtn.type = 'button';
            octUpBtn.className = 'bar-mini-btn';
            octUpBtn.textContent = '+8';
            octUpBtn.title = 'Subir una octava solo este compás';
            octUpBtn.addEventListener('click', (ev) => {
                ev.stopPropagation();
                this.updateSingleProgressionBar(bar.barIndex, (bar.barOct || 3) + 1, bar.resolutionId);
            });

            octControls.appendChild(octDownBtn);
            octControls.appendChild(octLbl);
            octControls.appendChild(octUpBtn);

            const resSelect = document.createElement('select');
            resSelect.className = 'bar-res-select';
            resSelect.title = 'Cambiar el tipo de resolución o usar aproximación libre en este compás';
            const noneOpt = document.createElement('option');
            noneOpt.value = 'none';
            noneOpt.textContent = 'Sin res. (Aprox. / Pivote)';
            resSelect.appendChild(noneOpt);
            const validResList = bar.isMinor ? this.data.resolutionsMinor : this.data.resolutionsMajor;
            validResList.forEach(r => {
                const opt = document.createElement('option');
                opt.value = r.id;
                opt.textContent = r.shortLabel || r.name;
                resSelect.appendChild(opt);
            });
            resSelect.value = bar.resolutionId || 'none';
            resSelect.addEventListener('click', (ev) => ev.stopPropagation());
            resSelect.addEventListener('change', (ev) => {
                ev.stopPropagation();
                this.updateSingleProgressionBar(bar.barIndex, bar.barOct || 3, resSelect.value);
            });

            editRow.appendChild(octControls);
            editRow.appendChild(resSelect);

            const chipsWrap = document.createElement('div');
            chipsWrap.className = 'bar-notes-chips';

            bar.notes.forEach((note, nIdx) => {
                const chip = document.createElement('span');
                const isRandom = note.type === 'random';
                chip.className = `bar-note-chip${isRandom ? '' : ' chip-res'}${note.isRest ? ' chip-rest' : ''}`;
                if (isRandom) {
                    chip.title = 'Clic para silenciar · × según el modo elegido';
                    chip.innerHTML = `${note.isRest ? '𝄾' : note.noteName}<span class="bar-chip-del" title="Quitar nota">×</span>`;
                    chip.addEventListener('click', (ev) => {
                        ev.stopPropagation();
                        if (ev.target.classList.contains('bar-chip-del')) {
                            if (this.state.deleteMode === 'rest') {
                                note.isRest = true;
                            } else {
                                bar.notes.splice(nIdx, 1);
                            }
                        } else {
                            note.isRest = !note.isRest;
                        }
                        this.renderProgressionUI();
                    });
                } else {
                    chip.textContent = note.noteName;
                }
                chipsWrap.appendChild(chip);
            });

            card.appendChild(header);
            card.appendChild(editRow);
            if (bar.phraseDevice) {
                const devTag = document.createElement('span');
                devTag.className = 'bar-device-tag';
                devTag.textContent = `Recurso: ${bar.phraseDevice}`;
                card.appendChild(devTag);
            }
            card.appendChild(chipsWrap);
            gridEl.appendChild(card);
        });

        this.renderVexFlowStaff(staffEl, allNotes, {
            emptyText: 'Genera una progresión para ver su partitura.',
            groupByBarIndex: true
        });

        // Sincronizar mástil con el primer compás (o el compás activo)
        if (bars.length > 0) {
            this.state.activeProgressionFretBarIdx = -1;
            this.renderProgressionBarFretboard(bars[0]);
        }
    },

    renderProgressionBarFretboard: function (bar, activeNoteIdxInBar = -1) {
        const boardEl = this.elements.progressionFretboardContainer;
        const tabEl = this.elements.progressionTabContainer;
        const lblEl = this.elements.progressionFretboardLabel;
        if (!boardEl || !tabEl || !bar) return;

        if (this.state.activeProgressionFretBarIdx !== bar.barIndex) {
            this.state.activeProgressionFretBarIdx = bar.barIndex;
            const soundingNotes = bar.notes.filter(n => !n.isRest);
            const fingerings = this.computeGuitarFingerings(soundingNotes, { allowWiderSpan: true });
            const selected = fingerings[0];

            if (lblEl) {
                lblEl.textContent = `Mástil Sincronizado — Compás ${bar.barIndex + 1} (${bar.chordSymbol} · ${bar.phraseDevice || bar.resolutionName})`;
            }

            if (!selected) {
                boardEl.innerHTML = '<p class="empty-hint" style="padding:0.75rem;">Compás fuera de rango en esta octava.</p>';
                tabEl.textContent = '';
                return;
            }
            boardEl.innerHTML = this.renderFretboardSVG(selected);
            tabEl.textContent = this.renderGuitarTab(selected);
            boardEl.querySelectorAll('.fret-dot-group').forEach(group => {
                group.addEventListener('click', () => {
                    const midi = parseInt(group.getAttribute('data-midi'), 10);
                    if (!Number.isNaN(midi)) this.playSingleMidiNote(midi);
                });
            });
        }

        // Iluminar en tiempo real la nota activa del compás en el mástil
        boardEl.querySelectorAll('.fret-dot-group.playing-svg').forEach(el => el.classList.remove('playing-svg'));
        if (activeNoteIdxInBar >= 0 && bar.notes[activeNoteIdxInBar] && !bar.notes[activeNoteIdxInBar].isRest) {
            const activeMidi = bar.notes[activeNoteIdxInBar].midi;
            const dot = boardEl.querySelector(`.fret-dot-group[data-midi="${activeMidi}"]`);
            if (dot) dot.classList.add('playing-svg');
        }
    },

    // Mantiene visible la nota activa tanto en scroll horizontal del contenedor como en vertical (sistemas de 4 compases)
    revealActiveStaffNote: function (staffContainer, staffEl) {
        if (!staffContainer || !staffEl) return;
        this.scrollContainerToElement(staffContainer, staffEl);
        const rect = staffEl.getBoundingClientRect();
        const outOfVerticalView = rect.top < 40 || rect.bottom > (window.innerHeight - 40);
        if (outOfVerticalView && typeof staffEl.scrollIntoView === 'function') {
            staffEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
        }
    },

    playSingleProgressionBar: async function (bar) {
        if (!bar || !bar.notes.length) return;
        const barCard = this.elements.progressionBarsGrid.querySelector(`.progression-bar-card[data-bar-index="${bar.barIndex}"]`);
        const globalOffset = bar._globalOffset ?? 0;

        // Mostrar inmediatamente el compás seleccionado en la partitura y en el mástil sincronizado
        this.renderProgressionBarFretboard(bar, -1);
        const firstNoteEl = this.elements.progressionStaffContainer.querySelector(`.vf-stavenote[data-note-index="${globalOffset}"]`);
        if (firstNoteEl) {
            this.revealActiveStaffNote(this.elements.progressionStaffContainer, firstNoteEl);
        }

        await this.scheduleSequencePlayback(bar.notes, {
            customChords: [{ startIndex: 0, noteCount: bar.notes.length, rootCanonical: bar.rootCanonical, quality: bar.quality || (bar.isMinor ? 'm7' : '7') }],
            enforce44Bars: true,
            allowLoop: false,
            skipCountIn: true,
            onStepHighlight: (idx, active) => {
                if (barCard) barCard.classList.toggle('playing-bar', active);
                if (active) this.renderProgressionBarFretboard(bar, idx);
                const staffEl = this.elements.progressionStaffContainer.querySelector(`.vf-stavenote[data-note-index="${globalOffset + idx}"]`);
                if (staffEl) {
                    staffEl.classList.toggle('playing-svg', active);
                    if (active) {
                        this.revealActiveStaffNote(this.elements.progressionStaffContainer, staffEl);
                    }
                }
            }
        });
    },

    playProgression: async function (isLoopRestart = false) {
        if (this.state.progressionBars.length === 0) {
            this.generateProgression();
        }
        const bars = this.state.progressionBars;
        if (bars.length === 0) return;

        const allNotes = [];
        const customChords = [];
        let offset = 0;

        bars.forEach((bar, bIdx) => {
            if (bar.notes.length === 0) return;
            customChords.push({
                startIndex: offset,
                noteCount: bar.notes.length,
                barIndex: bar.barIndex,
                rootCanonical: bar.rootCanonical,
                nextRootCanonical: bars[(bIdx + 1) % bars.length]?.rootCanonical || bar.rootCanonical,
                quality: bar.quality || (bar.isMinor ? 'm7' : '7')
            });
            allNotes.push(...bar.notes);
            offset += bar.notes.length;
        });

        this.elements.progressionStaffContainer.scrollTo({ left: 0, behavior: 'auto' });

        await this.scheduleSequencePlayback(allNotes, {
            customChords,
            enforce44Bars: true,
            allowCallResponse: true,
            skipCountIn: isLoopRestart,
            allowLoop: this.state.isLooping,
            onLoopRestart: () => this.playProgression(true),
            onStepHighlight: (idx, active) => {
                const note = allNotes[idx];
                if (note && note.barIndex !== undefined) {
                    const bar = bars[note.barIndex];
                    const barCard = this.elements.progressionBarsGrid.querySelector(`.progression-bar-card[data-bar-index="${note.barIndex}"]`);
                    if (barCard) barCard.classList.toggle('playing-bar', active);
                    if (active && bar) {
                        const localIdx = idx - (bar._globalOffset ?? 0);
                        this.renderProgressionBarFretboard(bar, localIdx);
                    }
                }
                const staffEl = this.elements.progressionStaffContainer.querySelector(`.vf-stavenote[data-note-index="${idx}"]`);
                if (staffEl) {
                    staffEl.classList.toggle('playing-svg', active);
                    if (active) {
                        this.revealActiveStaffNote(this.elements.progressionStaffContainer, staffEl);
                    }
                }
            }
        });
    },

    setTransportButtonsState: function (playing) {
        if (this.elements.playButton && this.elements.stopButton) {
            this.elements.playButton.classList.toggle('hidden', playing);
            this.elements.stopButton.classList.toggle('hidden', !playing);
        }
        if (this.elements.playFinalButton && this.elements.stopFinalButton) {
            this.elements.playFinalButton.classList.toggle('hidden', playing);
            this.elements.stopFinalButton.classList.toggle('hidden', !playing);
        }
        if (this.elements.playProgressionButton && this.elements.stopProgressionButton) {
            this.elements.playProgressionButton.classList.toggle('hidden', playing);
            this.elements.stopProgressionButton.classList.toggle('hidden', !playing);
        }
    },

    scheduleSequencePlayback: async function (notesInfo, options) {
        this.stopPlayback();
        const ready = await this.initTone();
        if (!ready) return;

        const bpm = parseInt(this.elements.bpmInput.value, 10) || 120;
        const rhythmValue = this.elements.rhythmSelector.value;
        const beatSec = 60 / bpm;
        const barSec44 = beatSec * 4;

        let steps = [];
        let totalDuration = 0;

        if (options.enforce44Bars && options.customChords && options.customChords.length > 0) {
            // Cada compás de progresión dura exactamente 4 tiempos (o múltiplo de 4 tiempos en 4/4)
            let barStartTime = 0;
            options.customChords.forEach((chordSpan) => {
                const { steps: barSteps, totalDuration: barNotesDur } = this.getStepTimings(chordSpan.noteCount, bpm, rhythmValue);
                const fullBarsNeeded = Math.max(1, Math.ceil((barNotesDur - 0.001) / barSec44));
                const exactSpanDur = fullBarsNeeded * barSec44;

                barSteps.forEach(s => {
                    steps.push({ time: barStartTime + s.time, duration: s.duration });
                });
                chordSpan._startTime = barStartTime;
                chordSpan._duration = exactSpanDur;
                barStartTime += exactSpanDur;
            });
            totalDuration = barStartTime;
        } else {
            const res = this.getStepTimings(notesInfo.length, bpm, rhythmValue);
            steps = res.steps;
            totalDuration = res.totalDuration;
        }

        this.state.isPlaying = true;
        this.setTransportButtonsState(true);

        Tone.Transport.cancel();
        Tone.Transport.stop();
        Tone.Transport.position = 0;
        Tone.Transport.bpm.value = bpm;

        // Pequeño margen inicial (0.06s) + Cuenta Previa de 4 clics (si está activa)
        const baseLeadIn = 0.06;
        const doCountIn = this.state.useCountIn && !options.skipCountIn;
        const countInDur = doCountIn ? beatSec * 4 : 0;
        const leadIn = baseLeadIn + countInDur;

        if (doCountIn) {
            for (let beat = 0; beat < 4; beat++) {
                const clickTime = baseLeadIn + beat * beatSec;
                // Acentuar tiempos 2 y 4 (estilo jazz)
                const clickFreq = (beat === 1 || beat === 3) ? 1320 : 880;
                const clickId = Tone.Transport.scheduleOnce((time) => {
                    if (this.state.clickSynth) {
                        this.state.clickSynth.triggerAttackRelease(clickFreq, 0.04, time);
                    }
                    Tone.Draw.schedule(() => {
                        if (this.state.isPlaying) {
                            this.setPlaybackStatusBanner(`Cuenta previa: ${beat + 1} / 4`, 'countin');
                        }
                    }, time);
                }, clickTime);
                this.state.transportEvents.push(clickId);
            }
            const clearCountInId = Tone.Transport.scheduleOnce((time) => {
                Tone.Draw.schedule(() => {
                    if (this.state.isPlaying) this.setPlaybackStatusBanner('');
                }, time);
            }, leadIn);
            this.state.transportEvents.push(clearCountInId);
        }

        // Programar Acordes Base + Walking Bass (4 negras por compás)
        if (options.customChords && options.customChords.length > 0) {
            options.customChords.forEach((chordSpan, spanIdx) => {
                const startT = chordSpan._startTime !== undefined ? chordSpan._startTime : (steps[chordSpan.startIndex]?.time || 0);
                const spanDur = chordSpan._duration !== undefined ? chordSpan._duration : barSec44;
                const chordId = Tone.Transport.scheduleOnce((time) => {
                    this.triggerChordForRoot(time, spanDur, chordSpan.rootCanonical, chordSpan.quality || chordSpan.isMinor);
                }, leadIn + startT);
                this.state.transportEvents.push(chordId);

                // Walking Bass (4 negras por compás con aproximación cromática al siguiente acorde)
                if (this.state.useWalkingBass) {
                    const nextRoot = chordSpan.nextRootCanonical || options.customChords[(spanIdx + 1) % options.customChords.length]?.rootCanonical || chordSpan.rootCanonical;
                    const bassLine = this.buildWalkingBassMidisForBar(chordSpan.rootCanonical, chordSpan.quality || (chordSpan.isMinor ? 'm7' : '7'), nextRoot);
                    const numBarsInSpan = Math.max(1, Math.round(spanDur / barSec44));
                    for (let b = 0; b < numBarsInSpan; b++) {
                        bassLine.forEach((bassMidi, beatIdx) => {
                            const bassTime = leadIn + startT + (b * 4 + beatIdx) * beatSec;
                            const bassId = Tone.Transport.scheduleOnce((time) => {
                                if (this.state.bassSynth) {
                                    this.state.bassSynth.triggerAttackRelease(Tone.Midi(bassMidi).toFrequency(), beatSec * 0.85, time);
                                }
                            }, bassTime);
                            this.state.transportEvents.push(bassId);
                        });
                    }
                }
            });
        } else {
            const chordEventId = Tone.Transport.scheduleOnce((time) => {
                this.triggerBackingChord(time, totalDuration, options.isMinorContext);
            }, leadIn);
            this.state.transportEvents.push(chordEventId);

            if (this.state.useWalkingBass) {
                const rootCanonical = this.elements.rootNoteSelector.value || 'C';
                const quality = options.isMinorContext ? 'm7' : '7';
                const bassLine = this.buildWalkingBassMidisForBar(rootCanonical, quality, rootCanonical);
                const totalBeats = Math.max(4, Math.ceil(totalDuration / beatSec));
                for (let beatIdx = 0; beatIdx < totalBeats; beatIdx++) {
                    const bassMidi = bassLine[beatIdx % 4];
                    const bassId = Tone.Transport.scheduleOnce((time) => {
                        if (this.state.bassSynth) {
                            this.state.bassSynth.triggerAttackRelease(Tone.Midi(bassMidi).toFrequency(), beatSec * 0.85, time);
                        }
                    }, leadIn + beatIdx * beatSec);
                    this.state.transportEvents.push(bassId);
                }
            }
        }

        // Modo Pregunta y Respuesta (Call & Response): 2 compases suena la melodía, 2 compases improvisa el usuario
        const useCallResp = Boolean(options.allowCallResponse && this.state.useCallResponse);
        if (useCallResp) {
            document.querySelectorAll('.progression-bar-card').forEach(card => {
                const bIdx = parseInt(card.getAttribute('data-bar-index'), 10);
                card.classList.toggle('response-turn', Math.floor(bIdx / 2) % 2 === 1);
            });
        }

        steps.forEach((step, idx) => {
            const note = notesInfo[idx];
            const isResponseBar = useCallResp && note && note.barIndex !== undefined && (Math.floor(note.barIndex / 2) % 2 === 1);
            const freq = note && !note.isRest && !isResponseBar ? Tone.Midi(note.midi).toFrequency() : null;

            const noteOnId = Tone.Transport.scheduleOnce((time) => {
                if (this.state.synth && freq !== null) {
                    this.state.synth.triggerAttackRelease(freq, Math.max(0.08, step.duration * 0.92), time);
                }
                Tone.Draw.schedule(() => {
                    if (this.state.isPlaying) {
                        options.onStepHighlight(idx, true);
                        if (useCallResp && note && note.barIndex !== undefined) {
                            if (isResponseBar) {
                                this.setPlaybackStatusBanner(`🎸 Tu turno (Improvisa tu respuesta — Compás ${note.barIndex + 1})`, 'response');
                            } else {
                                this.setPlaybackStatusBanner(`🎧 Escucha la pregunta (Compás ${note.barIndex + 1})`, '');
                            }
                        }
                    }
                }, time);
            }, leadIn + step.time);

            const noteOffId = Tone.Transport.scheduleOnce((time) => {
                Tone.Draw.schedule(() => {
                    options.onStepHighlight(idx, false);
                }, time);
            }, leadIn + step.time + step.duration * 0.92);

            this.state.transportEvents.push(noteOnId, noteOffId);
        });

        const endEventId = Tone.Transport.scheduleOnce((time) => {
            Tone.Draw.schedule(() => {
                if (!this.state.isPlaying) return;
                if (options.allowLoop && this.state.isLooping && options.onLoopRestart) {
                    // Acelerador automático de tempo (Speed Trainer): +5 BPM cada 2 vueltas completas
                    if (this.state.useSpeedTrainer) {
                        this.state.speedTrainerLoops = (this.state.speedTrainerLoops || 0) + 1;
                        if (this.state.speedTrainerLoops % 2 === 0) {
                            const curBpm = parseInt(this.elements.bpmInput.value, 10) || 120;
                            const nextBpm = Math.min(240, curBpm + 5);
                            if (nextBpm > curBpm) {
                                this.applyStandardBpm({ bpm: nextBpm });
                                this.showMessage(`Acelerador: subiendo a ${nextBpm} BPM.`, 'success');
                            }
                        }
                    }
                    options.onLoopRestart();
                } else {
                    this.stopPlayback();
                }
            }, time);
        }, leadIn + totalDuration + 0.05);

        this.state.transportEvents.push(endEventId);
        Tone.Transport.start('+0.02');
    },

    stopPlayback: function () {
        this.state.isPlaying = false;
        this.setPlaybackStatusBanner('');
        if (typeof Tone !== 'undefined' && Tone.Transport) {
            this.state.transportEvents.forEach(id => Tone.Transport.clear(id));
            this.state.transportEvents = [];
            Tone.Transport.stop();
            Tone.Transport.cancel();
        }
        if (this.state.synth) this.state.synth.releaseAll();
        if (this.state.chordSynth) this.state.chordSynth.releaseAll();
        if (this.state.bassSynth) this.state.bassSynth.triggerRelease();

        document.querySelectorAll('.playing, .playing-note, .playing-svg, .playing-bar, .response-turn').forEach(el => {
            el.classList.remove('playing', 'playing-note', 'playing-svg', 'playing-bar', 'response-turn');
        });
        this.setTransportButtonsState(false);
    },

    clearAll: function () {
        this.stopPlayback();
        this.state.randomSequence = [];
        this.state.selectedResolutions = [];
        this.updateUI();
    },

    // =========================================================================
    // FAVORITOS (localStorage)
    // =========================================================================
    loadFavoritesFromStorage: function () {
        try {
            const raw = localStorage.getItem('resolucionesBluesFavorites');
            this.state.favorites = raw ? JSON.parse(raw) : [];
        } catch {
            this.state.favorites = [];
        }
    },

    persistFavorites: function () {
        try {
            localStorage.setItem('resolucionesBluesFavorites', JSON.stringify(this.state.favorites));
        } catch (err) {
            console.error('Error guardando favoritos:', err);
        }
    },

    saveCurrentAsFavorite: function () {
        const entries = this.getCombinedSequenceEntries();
        if (entries.length === 0) {
            this.showMessage('Crea primero una secuencia o selecciona resoluciones para guardar.', 'error');
            return;
        }
        const rootCanonical = this.elements.rootNoteSelector.value;
        const rootLabel = this.elements.rootNoteSelector.selectedOptions[0]?.textContent || rootCanonical;
        const scaleLabel = this.elements.scaleSelect.selectedOptions[0]?.textContent || '';

        const fav = {
            id: Date.now().toString(),
            name: `${rootLabel} ${scaleLabel} (${entries.length} notas)`,
            root: rootCanonical,
            scale: this.elements.scaleSelect.value,
            octave: this.elements.octaveSelect.value,
            bpm: this.elements.bpmInput.value,
            rhythm: this.elements.rhythmSelector.value,
            isFlatMode: this.state.isFlatMode,
            randomSequence: [...this.state.randomSequence],
            selectedResolutions: [...this.state.selectedResolutions],
            activeResolutionId: this.state.activeResolutionId,
            notesPreview: entries.map(e => e.noteName).join(' - ')
        };

        this.state.favorites.unshift(fav);
        if (this.state.favorites.length > 15) this.state.favorites.pop();
        this.persistFavorites();
        this.renderFavoritesUI();
        this.showMessage('Frase guardada en Favoritas.', 'success');
    },

    renderFavoritesUI: function () {
        const container = this.elements.favoritesList;
        container.innerHTML = '';
        if (this.state.favorites.length === 0) {
            container.innerHTML = '<span class="empty-hint">Aún no has guardado frases favoritas.</span>';
            return;
        }

        this.state.favorites.forEach(fav => {
            const row = document.createElement('div');
            row.className = 'favorite-row';
            row.innerHTML = `
                <div class="favorite-info">
                    <span class="favorite-name">${fav.name} · ${fav.bpm} BPM</span>
                    <span class="favorite-meta">${fav.notesPreview}</span>
                </div>
                <div class="favorite-actions">
                    <button type="button" class="fav-btn fav-load">Cargar</button>
                    <button type="button" class="fav-btn fav-delete">Eliminar</button>
                </div>
            `;
            row.querySelector('.fav-load').addEventListener('click', () => this.loadFavorite(fav));
            row.querySelector('.fav-delete').addEventListener('click', () => {
                this.state.favorites = this.state.favorites.filter(f => f.id !== fav.id);
                this.persistFavorites();
                this.renderFavoritesUI();
            });
            container.appendChild(row);
        });
    },

    loadFavorite: function (fav) {
        this.stopPlayback();
        this.state.isFlatMode = !!fav.isFlatMode;
        this.elements.enharmonicToggleButton.textContent = this.state.isFlatMode
            ? 'Mostrar Sostenidos (#)'
            : 'Mostrar Bemoles (b)';
        this.updateRootNoteSelector(fav.root);
        this.elements.scaleSelect.value = fav.scale;
        this.elements.octaveSelect.value = fav.octave || '3';
        this.state.resolutionOctave = parseInt(this.elements.octaveSelect.value, 10) || 3;
        this.elements.bpmInput.value = fav.bpm || '120';
        this.elements.bpmValue.textContent = fav.bpm || '120';
        this.elements.rhythmSelector.value = fav.rhythm || '0.5-swing';
        this.state.randomSequence = [...(fav.randomSequence || [])];
        this.state.selectedResolutions = [...(fav.selectedResolutions || [])];
        this.state.activeResolutionId = fav.activeResolutionId || 'major-0';
        this.handleScaleSelectChange();
        this.showMessage('Frase cargada.', 'success');
    },

    // =========================================================================
    // EXPORTACIÓN A JPEG Y PDF (captura exacta de VexFlow SVG + Mástil + TAB)
    // =========================================================================
    serializeSvgElementToImage: function (svgElement) {
        return new Promise((resolve, reject) => {
            if (!svgElement) {
                resolve(null);
                return;
            }
            const clone = svgElement.cloneNode(true);
            clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            const w = parseFloat(clone.getAttribute('width')) || svgElement.getBoundingClientRect().width || 600;
            const h = parseFloat(clone.getAttribute('height')) || svgElement.getBoundingClientRect().height || 175;
            clone.setAttribute('width', String(w));
            clone.setAttribute('height', String(h));

            const serializer = new XMLSerializer();
            const svgString = serializer.serializeToString(clone);
            const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const img = new Image();
            img.onload = () => {
                URL.revokeObjectURL(url);
                resolve({ img, width: w, height: h });
            };
            img.onerror = (err) => {
                URL.revokeObjectURL(url);
                reject(err);
            };
            img.src = url;
        });
    },

    buildExportCanvas: async function () {
        const rootLabel = this.elements.rootNoteSelector.selectedOptions[0]?.textContent || 'C';
        const scaleLabel = this.elements.scaleSelect.selectedOptions[0]?.textContent || '';
        const rhythmLabel = this.elements.rhythmSelector.selectedOptions[0]?.textContent || '';
        const bpm = this.elements.bpmInput.value;

        const seqEntries = this.getCombinedSequenceEntries();
        const activeRes = this.getResolutionById(this.state.activeResolutionId) || this.data.resolutionsMajor[0];
        const selectedFingering = this.state.currentFingerings[this.state.activeFingeringIndex];
        const tabText = selectedFingering ? this.renderGuitarTab(selectedFingering) : '';

        const seqSvgEl = this.elements.sequenceStaffContainer.querySelector('svg');
        const resSvgEl = this.elements.resolutionStaffContainer.querySelector('svg');
        const fretSvgEl = this.elements.guitarFretboardContainer.querySelector('svg');

        const [seqData, resData, fretData] = await Promise.all([
            seqEntries.length > 0 ? this.serializeSvgElementToImage(seqSvgEl) : Promise.resolve(null),
            this.serializeSvgElementToImage(resSvgEl),
            this.serializeSvgElementToImage(fretSvgEl)
        ]);

        const canvasW = 1400;
        const pad = 54;
        const innerW = canvasW - pad * 2;

        let totalH = 150;
        if (seqData) {
            const s = Math.min(1.25, innerW / seqData.width);
            totalH += 44 + seqData.height * s + 42;
        }
        if (resData) {
            const s = Math.min(1.25, innerW / resData.width);
            totalH += 44 + resData.height * s + 34;
        }
        if (fretData && selectedFingering) {
            const s = Math.min(1.15, innerW / fretData.width);
            totalH += 44 + fretData.height * s + 175;
        }
        totalH += 56;

        const canvas = document.createElement('canvas');
        canvas.width = canvasW;
        canvas.height = Math.ceil(totalH);
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Encabezado
        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 34px Inter, "Segoe UI", Arial, sans-serif';
        ctx.fillText('Resoluciones Blues', pad, 60);

        ctx.fillStyle = '#475569';
        ctx.font = '600 17px Inter, "Segoe UI", Arial, sans-serif';
        ctx.fillText(
            `Tonalidad: ${rootLabel}  |  Escala: ${scaleLabel}  |  Guitarra 8vb (Suena octava ${this.state.resolutionOctave})  |  BPM: ${bpm}  |  Ritmo: ${rhythmLabel}`,
            pad, 92
        );

        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pad, 112);
        ctx.lineTo(canvasW - pad, 112);
        ctx.stroke();

        let cursorY = 146;

        // 1. Partitura de la Secuencia Combinada
        if (seqData) {
            const chordInfo = this.getPhraseChordInfo();
            ctx.fillStyle = '#0F172A';
            ctx.font = 'bold 20px Inter, "Segoe UI", Arial, sans-serif';
            ctx.fillText(`1. Partitura de la Secuencia Combinada — Acorde: ${chordInfo.symbol} (Guitarra 8vb)`, pad, cursorY);
            cursorY += 14;

            const scale = Math.min(1.25, innerW / seqData.width);
            const drawW = seqData.width * scale;
            const drawH = seqData.height * scale;
            ctx.drawImage(seqData.img, pad, cursorY, drawW, drawH);
            cursorY += drawH + 22;

            ctx.fillStyle = '#334155';
            ctx.font = '15px Inter, "Segoe UI", Arial, sans-serif';
            const seqSummary = seqEntries.map(e => `${e.noteName}(${e.interval})`).join('  ·  ');
            ctx.fillText(seqSummary, pad, cursorY);
            cursorY += 34;
        }

        // 2. Partitura de la Resolución Activa
        if (resData) {
            ctx.fillStyle = '#0F172A';
            ctx.font = 'bold 20px Inter, "Segoe UI", Arial, sans-serif';
            const secNum = seqData ? '2' : '1';
            ctx.fillText(
                `${secNum}. ${activeRes.name} en ${rootLabel} (${activeRes.formula.join(' → ')})`,
                pad, cursorY
            );
            cursorY += 14;

            const scale = Math.min(1.25, innerW / resData.width);
            const drawW = resData.width * scale;
            const drawH = resData.height * scale;
            ctx.drawImage(resData.img, pad, cursorY, drawW, drawH);
            cursorY += drawH + 30;
        }

        // 3. Mástil de Guitarra + Tablatura
        if (fretData && selectedFingering) {
            ctx.fillStyle = '#0F172A';
            ctx.font = 'bold 20px Inter, "Segoe UI", Arial, sans-serif';
            const fretSecNum = seqData ? '3' : '2';
            ctx.fillText(
                `${fretSecNum}. Mástil de Guitarra — Posición ${this.state.activeFingeringIndex + 1} (Trastes ${selectedFingering.minFret}–${selectedFingering.maxFret})`,
                pad, cursorY
            );
            cursorY += 14;

            const scale = Math.min(1.15, innerW / fretData.width);
            const drawW = fretData.width * scale;
            const drawH = fretData.height * scale;
            ctx.drawImage(fretData.img, pad, cursorY, drawW, drawH);
            cursorY += drawH + 24;

            ctx.fillStyle = '#F1F5F9';
            ctx.fillRect(pad, cursorY, innerW, 134);
            ctx.strokeStyle = '#CBD5E1';
            ctx.lineWidth = 1.5;
            ctx.strokeRect(pad, cursorY, innerW, 134);

            ctx.fillStyle = '#0F172A';
            ctx.font = '16px Consolas, "Courier New", monospace';
            tabText.split('\n').forEach((line, i) => {
                ctx.fillText(line, pad + 18, cursorY + 26 + i * 19);
            });
            cursorY += 150;
        }

        ctx.fillStyle = '#64748B';
        ctx.font = '13px Inter, "Segoe UI", Arial, sans-serif';
        ctx.fillText('Resoluciones Blues — Diseñado por Juan Miguel Ríos Redondo', pad, canvas.height - 20);

        return canvas;
    },

    triggerDownload: function (blobOrUrl, filename) {
        const a = document.createElement('a');
        if (typeof blobOrUrl === 'string') {
            a.href = blobOrUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
        } else {
            const url = URL.createObjectURL(blobOrUrl);
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
    },

    exportAsJPEG: async function () {
        try {
            const canvas = await this.buildExportCanvas();
            const rootLabel = (this.elements.rootNoteSelector.selectedOptions[0]?.textContent || 'C').replace('#', 's');
            const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
            this.triggerDownload(jpegDataUrl, `resoluciones-blues-${rootLabel}.jpg`);
            this.showMessage('Imagen JPEG exportada correctamente.', 'success');
        } catch (err) {
            console.error('Error exportando JPEG:', err);
            this.showMessage('No se pudo exportar en JPEG.', 'error');
        }
    },

    exportAsPDF: async function () {
        try {
            const canvas = await this.buildExportCanvas();
            const rootLabel = (this.elements.rootNoteSelector.selectedOptions[0]?.textContent || 'C').replace('#', 's');
            const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
            const pdfBlob = this.createPdfBlobFromJpeg(jpegDataUrl, canvas.width, canvas.height);
            this.triggerDownload(pdfBlob, `resoluciones-blues-${rootLabel}.pdf`);
            this.showMessage('Documento PDF exportado correctamente.', 'success');
        } catch (err) {
            console.error('Error exportando PDF:', err);
            this.showMessage('No se pudo exportar en PDF.', 'error');
        }
    },

    buildProgressionExportCanvas: async function () {
        if (this.state.progressionBars.length === 0) {
            this.generateProgression();
        }
        const progSvgEl = this.elements.progressionStaffContainer.querySelector('svg');
        const progData = await this.serializeSvgElementToImage(progSvgEl);
        if (!progData) {
            throw new Error('No hay partitura de progresión para exportar.');
        }

        const standard = this.getSelectedStandard();
        const styleLabel = this.elements.progressionStyleSelect.selectedOptions[0]?.textContent || '';
        const rootLabel = this.getDisplayNoteName(this.getActiveProgressionRootCanonical());
        const rhythmLabel = this.elements.rhythmSelector.selectedOptions[0]?.textContent || '';
        const bpm = this.elements.bpmInput.value;

        const canvasW = 1400;
        const pad = 54;
        const innerW = canvasW - pad * 2;
        const scale = Math.min(1.22, innerW / progData.width);
        const drawW = progData.width * scale;
        const drawH = progData.height * scale;

        const canvas = document.createElement('canvas');
        canvas.width = canvasW;
        canvas.height = Math.ceil(160 + drawH + 90);
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#0F172A';
        ctx.font = 'bold 30px Inter, "Segoe UI", Arial, sans-serif';
        ctx.fillText(standard.name, pad, 56);

        ctx.fillStyle = '#475569';
        ctx.font = '600 16px Inter, "Segoe UI", Arial, sans-serif';
        ctx.fillText(
            `Tonalidad: ${rootLabel}  |  Estilo: ${styleLabel}  |  4/4 (4 compases/sistema)  |  Guitarra 8vb (Octava ${this.state.progressionOctave})  |  ${bpm} BPM  |  ${rhythmLabel}`,
            pad, 88
        );

        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pad, 108);
        ctx.lineTo(canvasW - pad, 108);
        ctx.stroke();

        ctx.drawImage(progData.img, pad, 128, drawW, drawH);

        ctx.fillStyle = '#64748B';
        ctx.font = '13px Inter, "Segoe UI", Arial, sans-serif';
        ctx.fillText('Resoluciones Blues — Diseñado por Juan Miguel Ríos Redondo', pad, canvas.height - 22);

        return canvas;
    },

    exportProgressionAsJPEG: async function () {
        try {
            const canvas = await this.buildProgressionExportCanvas();
            const standard = this.getSelectedStandard();
            const rootLabel = (this.elements.rootNoteSelector.selectedOptions[0]?.textContent || 'C').replace('#', 's');
            const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
            this.triggerDownload(jpegDataUrl, `progresion-${standard.id}-${rootLabel}.jpg`);
            this.showMessage('Partitura de progresión exportada en JPEG.', 'success');
        } catch (err) {
            console.error('Error exportando progresión JPEG:', err);
            this.showMessage('No se pudo exportar la progresión en JPEG.', 'error');
        }
    },

    exportProgressionAsPDF: async function () {
        try {
            const canvas = await this.buildProgressionExportCanvas();
            const standard = this.getSelectedStandard();
            const rootLabel = (this.elements.rootNoteSelector.selectedOptions[0]?.textContent || 'C').replace('#', 's');
            const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
            const pdfBlob = this.createPdfBlobFromJpeg(jpegDataUrl, canvas.width, canvas.height);
            this.triggerDownload(pdfBlob, `progresion-${standard.id}-${rootLabel}.pdf`);
            this.showMessage('Partitura de progresión exportada en PDF.', 'success');
        } catch (err) {
            console.error('Error exportando progresión PDF:', err);
            this.showMessage('No se pudo exportar la progresión en PDF.', 'error');
        }
    },

    createPdfBlobFromJpeg: function (jpegDataUrl, imgWidth, imgHeight) {
        const base64 = jpegDataUrl.split(',')[1];
        const binaryStr = atob(base64);
        const jpegBytes = new Uint8Array(binaryStr.length);
        for (let i = 0; i < binaryStr.length; i++) {
            jpegBytes[i] = binaryStr.charCodeAt(i);
        }

        const landscape = imgWidth > imgHeight;
        const pageW = landscape ? 841.89 : 595.28;
        const pageH = landscape ? 595.28 : 841.89;
        const margin = 24;
        const availW = pageW - margin * 2;
        const availH = pageH - margin * 2;
        const scale = Math.min(availW / imgWidth, availH / imgHeight);
        const drawW = (imgWidth * scale).toFixed(2);
        const drawH = (imgHeight * scale).toFixed(2);
        const drawX = ((pageW - imgWidth * scale) / 2).toFixed(2);
        const drawY = (pageH - margin - imgHeight * scale).toFixed(2);

        const encoder = new TextEncoder();
        const chunks = [];
        const offsets = [0];
        let totalLength = 0;

        const pushStr = (str) => {
            const bytes = encoder.encode(str);
            chunks.push(bytes);
            totalLength += bytes.length;
        };
        const pushBytes = (bytes) => {
            chunks.push(bytes);
            totalLength += bytes.length;
        };

        pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

        offsets.push(totalLength);
        pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

        offsets.push(totalLength);
        pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

        offsets.push(totalLength);
        pushStr(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`);

        offsets.push(totalLength);
        pushStr(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`);
        pushBytes(jpegBytes);
        pushStr('\nendstream\nendobj\n');

        const contentStream = `q\n${drawW} 0 0 ${drawH} ${drawX} ${drawY} cm\n/Im0 Do\nQ\n`;
        offsets.push(totalLength);
        pushStr(`5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

        const xrefStart = totalLength;
        pushStr(`xref\n0 ${offsets.length}\n`);
        pushStr('0000000000 65535 f \n');
        for (let i = 1; i < offsets.length; i++) {
            pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
        }

        pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

        return new Blob(chunks, { type: 'application/pdf' });
    },

    syncProgressionOctaveButtons: function () {
        if (!this.elements.progressionOctaveButtons) return;
        Array.from(this.elements.progressionOctaveButtons.querySelectorAll('button')).forEach(btn => {
            const btnOct = parseInt(btn.getAttribute('data-octave'), 10);
            btn.classList.toggle('selected', btnOct === this.state.progressionOctave);
        });
    },

    setPanelCollapsed: function (panel, collapsed) {
        if (!panel) return;
        panel.classList.toggle('collapsed', collapsed);
        const toggleBtn = panel.querySelector('.collapse-toggle-btn');
        if (toggleBtn) {
            toggleBtn.textContent = collapsed ? '+' : '−';
            toggleBtn.setAttribute('aria-expanded', String(!collapsed));
        }
    },

    // =========================================================================
    // MODAL DE BIENVENIDA Y MODO GUIADO AUTOMÁTICO (17 PASOS — TODAS LAS RESOLUCIONES)
    // =========================================================================
    openWelcomeModal: function () {
        if (!this.elements.welcomeModeModal || !this.elements.welcomeModeBackdrop) return;
        this.elements.welcomeModeBackdrop.classList.remove('hidden');
        this.elements.welcomeModeModal.classList.remove('hidden');
    },

    closeWelcomeModal: function () {
        if (!this.elements.welcomeModeModal || !this.elements.welcomeModeBackdrop) return;
        this.elements.welcomeModeBackdrop.classList.add('hidden');
        this.elements.welcomeModeModal.classList.add('hidden');
    },

    // Construye automáticamente el recorrido completo garantizando las 11 resoluciones (7 mayores + 4 menores)
    // y su aplicación inmediata en los 6 standards del Plan de Trabajo
    getGuidedCurriculumSteps: function () {
        const steps = [];
        (this.data.studyPlan || []).forEach((phase) => {
            if (Array.isArray(phase.focusResIds) && phase.focusResIds.length > 0) {
                phase.focusResIds.forEach((resId) => {
                    const resObj = this.getResolutionById(resId);
                    if (!resObj) return;
                    steps.push({
                        kind: 'resolution',
                        phaseId: phase.id,
                        phaseName: phase.phase,
                        resId: resObj.id,
                        title: `${phase.phase}: ${resObj.name} (${resObj.formula.join(' → ')})`,
                        description: `Escucha y practica "${resObj.name}" en la partitura y en las digitaciones del mástil (${this.getDisplayNoteName(phase.practiceKey)}, ${phase.studyBpm} BPM).`,
                        phase
                    });
                });
            }
            steps.push({
                kind: 'repertoire',
                phaseId: phase.id,
                phaseName: phase.phase,
                title: `${phase.phase} en Repertorio: ${phase.standardLabel}`,
                description: `Aplicación real sobre ${phase.standardLabel} (${phase.studyBpm} BPM): observa en verde las resoluciones de esta fase equilibradas con aproximaciones métricas y arpegios pivote.`,
                phase
            });
        });
        return steps;
    },

    startGuidedMode: function (startIdx = 0) {
        this.state.guidedModeActive = true;
        if (this.elements.guidedSessionBar) {
            this.elements.guidedSessionBar.classList.remove('hidden');
        }
        const steps = this.getGuidedCurriculumSteps();
        // Si ya hay fases completadas y startIdx === 0, retomar en el primer paso de una fase pendiente
        let targetIdx = startIdx;
        if (startIdx === 0 && this.state.studyPlanCompleted.length > 0) {
            const completedSet = new Set(this.state.studyPlanCompleted);
            const firstPending = steps.findIndex(s => !completedSet.has(s.phaseId));
            if (firstPending !== -1) targetIdx = firstPending;
        }
        this.runGuidedStep(targetIdx);
    },

    runGuidedStep: function (index) {
        const steps = this.getGuidedCurriculumSteps();
        if (steps.length === 0) return;
        const safeIdx = Math.max(0, Math.min(steps.length - 1, index));
        this.state.guidedStepIndex = safeIdx;
        const step = steps[safeIdx];

        if (this.elements.guidedStepBadge) {
            this.elements.guidedStepBadge.textContent = `Paso ${safeIdx + 1} de ${steps.length}`;
        }
        if (this.elements.guidedStepTitle) {
            this.elements.guidedStepTitle.textContent = step.title;
        }
        if (this.elements.guidedStepDesc) {
            this.elements.guidedStepDesc.textContent = step.description;
        }
        if (this.elements.guidedProgressFill) {
            this.elements.guidedProgressFill.style.width = `${Math.round(((safeIdx + 1) / steps.length) * 100)}%`;
        }
        if (this.elements.guidedPrevBtn) {
            this.elements.guidedPrevBtn.disabled = safeIdx === 0;
            this.elements.guidedPrevBtn.style.opacity = safeIdx === 0 ? '0.45' : '1';
        }
        if (this.elements.guidedNextBtn) {
            this.elements.guidedNextBtn.textContent = safeIdx === steps.length - 1
                ? 'Finalizar Plan ✓'
                : 'Completar y Siguiente →';
        }

        if (step.kind === 'resolution') {
            this.stopPlayback();
            this.elements.rootNoteSelector.value = step.phase.practiceKey || 'C';
            this.elements.scaleSelect.value = step.phase.practiceScale || 'BluesMajor';
            this.state.resolutionOctave = step.phase.octave || 3;
            this.state.progressionOctave = step.phase.octave || 3;
            this.elements.octaveSelect.value = String(this.state.resolutionOctave);
            this.applyStandardBpm({ bpm: step.phase.studyBpm || 100 });
            this.state.activeResolutionId = step.resId;
            this.state.activeFingeringIndex = 0;
            this.state.selectedResolutions = [step.resId];
            this.focusWorkflowSection('resolutions');
            this.updateUI();
            if (this.elements.panelInspector) {
                this.elements.panelInspector.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        } else {
            this.applyStudyStepToRepertoire(step.phase);
        }
    },

    playCurrentGuidedStep: async function () {
        const steps = this.getGuidedCurriculumSteps();
        const step = steps[this.state.guidedStepIndex];
        if (!step) return;
        if (step.kind === 'resolution') {
            await this.playActiveResolution();
        } else {
            await this.playProgression();
        }
    },

    nextGuidedStep: function () {
        const steps = this.getGuidedCurriculumSteps();
        const current = steps[this.state.guidedStepIndex];
        if (current && current.kind === 'repertoire') {
            this.toggleStudyStepCompleted(current.phaseId, true);
        }
        if (this.state.guidedStepIndex >= steps.length - 1) {
            this.showMessage('¡Felicidades! Completaste todo el Plan de Trabajo Guiado con las 11 resoluciones aplicadas al repertorio.', 'success');
            this.exitGuidedMode();
            return;
        }
        this.runGuidedStep(this.state.guidedStepIndex + 1);
    },

    prevGuidedStep: function () {
        if (this.state.guidedStepIndex > 0) {
            this.runGuidedStep(this.state.guidedStepIndex - 1);
        }
    },

    exitGuidedMode: function () {
        this.stopPlayback();
        this.state.guidedModeActive = false;
        if (this.elements.guidedSessionBar) {
            this.elements.guidedSessionBar.classList.add('hidden');
        }
        this.focusWorkflowSection('resolutions');
    },

    // =========================================================================
    // MODO CLARO / OSCURO (CLARO PREDETERMINADO)
    // =========================================================================
    initTheme: function () {
        let saved = 'light';
        try {
            const raw = localStorage.getItem('resolucionesBluesTheme');
            if (raw === 'dark' || raw === 'light') saved = raw;
        } catch { /* sin localStorage */ }
        this.applyTheme(saved);
    },

    applyTheme: function (theme) {
        const safeTheme = theme === 'dark' ? 'dark' : 'light';
        this.state.theme = safeTheme;
        document.body.classList.toggle('theme-light', safeTheme === 'light');
        if (this.elements.themeToggleButton) {
            this.elements.themeToggleButton.textContent = safeTheme === 'light'
                ? '🌙 Modo Oscuro'
                : '☀️ Modo Claro';
        }
        try {
            localStorage.setItem('resolucionesBluesTheme', safeTheme);
        } catch { /* ignorar */ }
    },

    toggleTheme: function () {
        this.applyTheme(this.state.theme === 'light' ? 'dark' : 'light');
    },

    // =========================================================================
    // PLAN DE TRABAJO GUIADO (APLICADO AL REPERTORIO)
    // =========================================================================
    loadStudyPlanProgress: function () {
        try {
            const raw = localStorage.getItem('resolucionesBluesStudyPlan');
            const parsed = raw ? JSON.parse(raw) : [];
            this.state.studyPlanCompleted = Array.isArray(parsed) ? parsed : [];
        } catch {
            this.state.studyPlanCompleted = [];
        }
    },

    persistStudyPlanProgress: function () {
        try {
            localStorage.setItem('resolucionesBluesStudyPlan', JSON.stringify(this.state.studyPlanCompleted));
        } catch { /* ignorar */ }
    },

    toggleStudyStepCompleted: function (stepId, checked) {
        const set = new Set(this.state.studyPlanCompleted);
        if (checked) set.add(stepId);
        else set.delete(stepId);
        this.state.studyPlanCompleted = Array.from(set);
        this.persistStudyPlanProgress();
        this.renderStudyPlanUI();
    },

    practiceStudyStepResolution: async function (step) {
        this.stopPlayback();
        if (step.practiceKey) {
            this.elements.rootNoteSelector.value = step.practiceKey;
        }
        if (step.practiceScale) {
            this.elements.scaleSelect.value = step.practiceScale;
        }
        if (step.octave) {
            this.state.resolutionOctave = step.octave;
            this.state.progressionOctave = step.octave;
            this.elements.octaveSelect.value = String(step.octave);
        }
        if (step.studyBpm) {
            this.applyStandardBpm({ bpm: step.studyBpm });
        }

        const firstResId = (step.focusResIds && step.focusResIds.length > 0) ? step.focusResIds[0] : 'major-0';
        this.state.activeResolutionId = firstResId;
        this.state.activeFingeringIndex = 0;
        this.state.selectedResolutions = step.focusResIds ? [...step.focusResIds] : ['major-0', 'minor-0'];

        this.focusWorkflowSection('resolutions');
        this.updateUI();
        if (this.elements.panelInspector) {
            this.elements.panelInspector.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        this.showMessage(`${step.phase}: practicando resoluciones a ${step.studyBpm} BPM.`, 'success');
        await this.playActiveResolution();
    },

    applyStudyStepToRepertoire: function (step) {
        this.stopPlayback();
        if (this.elements.progressionStyleSelect) {
            this.elements.progressionStyleSelect.value = step.style;
            this.populateStandardsForStyle(step.style, step.standardId);
        }
        if (this.elements.progressionSelect && step.standardId) {
            this.elements.progressionSelect.value = step.standardId;
        }
        this.updateProgressionKeySelector('original');
        if (step.octave) {
            this.state.progressionOctave = step.octave;
            this.syncProgressionOctaveButtons();
        }
        this.focusWorkflowSection('progression');
        this.generateProgression({
            focusResolutionIds: step.focusResIds,
            customBpm: step.studyBpm
        });
        if (this.elements.progressionPanel) {
            this.elements.progressionPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        this.showMessage(`${step.phase} aplicada en ${step.standardLabel} (${step.studyBpm} BPM).`, 'success');
    },

    renderStudyPlanUI: function () {
        const grid = this.elements.studyPlanGrid;
        if (!grid) return;
        const plan = this.data.studyPlan || [];
        const completedSet = new Set(this.state.studyPlanCompleted);
        const doneCount = plan.filter(s => completedSet.has(s.id)).length;
        const pct = plan.length > 0 ? Math.round((doneCount / plan.length) * 100) : 0;

        if (this.elements.studyPlanProgressBadge) {
            this.elements.studyPlanProgressBadge.textContent = `${doneCount} / ${plan.length} fases`;
        }
        if (this.elements.studyPlanProgressFill) {
            this.elements.studyPlanProgressFill.style.width = `${pct}%`;
        }

        grid.innerHTML = '';
        plan.forEach((step) => {
            const isDone = completedSet.has(step.id);
            const card = document.createElement('div');
            card.className = `study-step-card${isDone ? ' completed' : ''}`;

            card.innerHTML = `
                <div class="study-step-top">
                    <span class="study-phase-badge">${step.phase}</span>
                    <label class="study-check-label">
                        <input type="checkbox" ${isDone ? 'checked' : ''} aria-label="Marcar ${step.phase} como completada">
                        <span>${isDone ? 'Completada' : 'Pendiente'}</span>
                    </label>
                </div>
                <h3 class="study-step-title">${step.title}</h3>
                <p class="study-step-goal">${step.goal}</p>
                <div class="study-step-meta">
                    <span class="study-meta-res">Resoluciones: ${step.resLabel}</span>
                    <span class="study-meta-rep">Repertorio: ${step.standardLabel} · ${step.studyBpm} BPM</span>
                </div>
                <div class="study-step-actions">
                    <button type="button" class="study-action-btn study-btn-practice">🎸 Estudiar Resolución</button>
                    <button type="button" class="study-action-btn study-btn-repertoire">🎼 Aplicar al Repertorio</button>
                </div>
            `;

            const checkbox = card.querySelector('input[type="checkbox"]');
            checkbox.addEventListener('change', () => {
                this.toggleStudyStepCompleted(step.id, checkbox.checked);
            });
            card.querySelector('.study-btn-practice').addEventListener('click', () => {
                this.practiceStudyStepResolution(step);
            });
            card.querySelector('.study-btn-repertoire').addEventListener('click', () => {
                this.applyStudyStepToRepertoire(step);
            });

            grid.appendChild(card);
        });
    },

    setMobileTab: function (tabName, options = {}) {
        const validTabs = ['inicio', 'frases', 'repertorio', 'mas'];
        const targetTab = validTabs.includes(tabName) ? tabName : 'inicio';
        this.state.activeMobileTab = targetTab;

        document.querySelectorAll('.tab-section[data-nav-tab]').forEach(sec => {
            sec.classList.toggle('active-tab', sec.getAttribute('data-nav-tab') === targetTab);
        });

        if (this.elements.mobileBottomNav) {
            this.elements.mobileBottomNav.querySelectorAll('.bottom-nav-item[data-tab]').forEach(btn => {
                const isActive = btn.getAttribute('data-tab') === targetTab;
                btn.classList.toggle('active', isActive);
                if (isActive) btn.setAttribute('aria-current', 'page');
                else btn.removeAttribute('aria-current');
            });
        }

        // Al cambiar de pestaña manualmente en móvil/tablet, asegurar que su contenido esté desplegado
        if (options.autoExpand) {
            const el = this.elements;
            if (targetTab === 'inicio') {
                this.setPanelCollapsed(el.panelMajor, false);
                this.setPanelCollapsed(el.panelMinor, false);
                this.setPanelCollapsed(el.panelInspector, false);
            } else if (targetTab === 'frases') {
                this.setPanelCollapsed(el.panelFinalCombination, false);
            } else if (targetTab === 'repertorio') {
                this.setPanelCollapsed(el.progressionPanel, false);
            } else if (targetTab === 'mas') {
                this.setPanelCollapsed(el.studyPlanPanel, false);
                this.setPanelCollapsed(el.panelFavorites, false);
            }
        }

        if (options.scrollToTop && window.innerWidth < 1024) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    },

    // Enfoca una sección de trabajo y minimiza las secciones inactivas
    focusWorkflowSection: function (mode) {
        const el = this.elements;
        if (mode === 'resolutions') {
            this.setMobileTab('inicio');
            this.setPanelCollapsed(el.panelMajor, false);
            this.setPanelCollapsed(el.panelMinor, false);
            this.setPanelCollapsed(el.panelInspector, false);
            this.setPanelCollapsed(el.panelFinalCombination, true);
            this.setPanelCollapsed(el.studyPlanPanel, true);
            this.setPanelCollapsed(el.progressionPanel, true);
            this.setPanelCollapsed(el.panelFavorites, true);
        } else if (mode === 'combination') {
            this.setMobileTab('frases');
            this.setPanelCollapsed(el.panelFinalCombination, false);
            this.setPanelCollapsed(el.studyPlanPanel, true);
            this.setPanelCollapsed(el.progressionPanel, true);
            this.setPanelCollapsed(el.panelFavorites, true);
        } else if (mode === 'progression') {
            this.setMobileTab('repertorio');
            this.setPanelCollapsed(el.progressionPanel, false);
            this.setPanelCollapsed(el.panelFinalCombination, true);
            this.setPanelCollapsed(el.panelFavorites, true);
        } else if (mode === 'study-plan') {
            this.setMobileTab('mas');
            this.setPanelCollapsed(el.studyPlanPanel, false);
            this.setPanelCollapsed(el.panelFinalCombination, true);
            this.setPanelCollapsed(el.panelFavorites, true);
        }
    },

    collapseUnusedPanels: function () {
        const hasSequence = this.getCombinedSequenceEntries().length > 0;
        const hasProgression = this.state.progressionBars.length > 0;

        if (!hasSequence && !hasProgression) {
            // Vista predeterminada: Resoluciones Mayores/Menores + Partitura y Mástil abiertos; lo demás minimizado
            this.focusWorkflowSection('resolutions');
            return;
        }

        document.querySelectorAll('.collapsible-panel').forEach(panel => {
            const sec = panel.getAttribute('data-section');
            let shouldKeepOpen = false;
            if (sec === 'combination' && hasSequence) shouldKeepOpen = true;
            if (sec === 'progression' && hasProgression) shouldKeepOpen = true;
            this.setPanelCollapsed(panel, !shouldKeepOpen);
        });
    },

    expandAllPanels: function () {
        document.querySelectorAll('.collapsible-panel').forEach(panel => {
            this.setPanelCollapsed(panel, false);
        });
    },

    // =========================================================================
    // TUTORIAL INTERACTIVO GUIADO (8 PASOS)
    // =========================================================================
    getTutorialSteps: function () {
        return [
            {
                selector: '.panel',
                title: '1. Controles Principales y Tonalidades (Bemoles)',
                body: 'Configura aquí la escala, la tonalidad fundamental (en bemoles por defecto: Db, Eb, Gb, Ab, Bb), el BPM, el ritmo (incluyendo Corchea Swing y Tresillos), la octava de guitarra y el timbre. También puedes activar el Bucle y el Acorde Base (7ª).',
                tip: 'Consejo: Si prefieres ver sostenidos (#), pulsa "Mostrar Sostenidos (#)".',
                onEnter: () => this.focusWorkflowSection('resolutions')
            },
            {
                selector: '.workspace-toolbar',
                title: '2. Secciones Minimizables y Diseño Automático',
                body: 'La interfaz se adapta automáticamente al tamaño de tu pantalla (PC, Tablet o Celular). Usa "Minimizar inactivas", "Expandir todo" o los botones (− / +) de cada panel para enfocarte solo en la sección que estás practicando.',
                tip: 'Por defecto inician abiertas las Resoluciones Mayores/Menores con su Partitura y Mástil.',
                onEnter: () => this.focusWorkflowSection('resolutions')
            },
            {
                selector: '.resolutions-pair-layout',
                title: '3. Resoluciones Mayores y Menores',
                body: 'Haz clic en cualquier resolución para escucharla, ver su partitura y digitaciones en el mástil, y agregarla a tu Combinación Final. Al volver a pulsarla se quita de la combinación.',
                tip: 'Prueba hacer clic en "Resolución de #2" o "Resolución de b5" para oír la tensión resolviendo al acorde.',
                onEnter: () => this.focusWorkflowSection('resolutions')
            },
            {
                selector: '#resolution-inspector-panel',
                title: '4. Partitura (Clave de Sol 8vb) y Mástil de Guitarra',
                body: 'La guitarra es un instrumento transpositor: el Do central escrito (C4) suena una octava abajo (5ta cuerda, traste 3). Usa los botones de octava (Grave / +8va / +15va) para cambiar simultáneamente la escritura, las posiciones del mástil y el sonido.',
                tip: 'Puedes elegir si ver etiquetas en la partitura (Ninguna, Nombre, Fórmula o Ambas) y hacer clic en cualquier punto del mástil para escuchar esa nota.',
                onEnter: () => {
                    this.setPanelCollapsed(this.elements.panelInspector, false);
                }
            },
            {
                selector: '#panel-final-combination',
                title: '5. Frase Aleatoria + Resoluciones (Combinación Final)',
                body: 'Al pulsar "Generar Secuencia", la app crea frases con enlaces a la nota más cercana y muestra el acorde sobre el que está construida la frase, su partitura en 4/4, el mástil y la tablatura.',
                tip: 'Al pulsar × en una nota aleatoria puedes cambiarla por silencio (sumando silencios consecutivos en 4/4) o correr la frase. Además puedes exportar a JPEG y PDF.',
                onEnter: () => {
                    this.setPanelCollapsed(this.elements.panelFinalCombination, false);
                }
            },
            {
                selector: '#progression-panel',
                title: '6. Progresión Armónica (5 Estilos · 100 Standards)',
                body: 'Elige entre 5 estilos (Blues, Swing, Bossa Nova, Modal/Funk y Bebop/Balada) con 20 standards esenciales cada uno. La partitura se organiza en 4 compases por sistema en 4/4 con cifrado de acordes y enlaces melódicos entre compases.',
                tip: 'Haz clic en cualquier compás para escucharlo y verlo iluminado en la partitura. También puedes cambiar la octava y descargar la progresión en JPEG o PDF.',
                onEnter: () => {
                    this.setPanelCollapsed(this.elements.progressionPanel, false);
                }
            },
            {
                selector: '#favorites-panel',
                title: '7. Frases Guardadas (Favoritas)',
                body: 'Guarda tus combinaciones favoritas desde Combinación Final para estudiarlas más adelante. Se almacenan en tu navegador y puedes recargarlas con un clic.',
                tip: 'Ideal para armar tu propio cuaderno de licks y resoluciones blues.',
                onEnter: () => {
                    this.setPanelCollapsed(this.elements.panelFavorites, false);
                }
            },
            {
                selector: '.app-header, h1',
                title: '8. ¡Listo para Practicar!',
                body: 'Atajos de teclado en PC: pulsa Espacio para Reproducir/Detener, G para Generar una nueva secuencia y L para activar/desactivar el Bucle. Puedes volver a abrir este tutorial en cualquier momento desde el botón "? Tutorial".',
                tip: '¡Buena práctica! Haz clic en "Finalizar" para volver a la vista predeterminada.',
                onEnter: () => this.focusWorkflowSection('resolutions')
            }
        ];
    },

    startTutorial: function () {
        this.stopPlayback();
        this.state.tutorialActive = true;
        this.state.tutorialStepIndex = 0;
        this.elements.tutorialBackdrop.classList.remove('hidden');
        this.elements.tutorialCard.classList.remove('hidden');
        this.showTutorialStep(0);
    },

    showTutorialStep: function (index) {
        const steps = this.getTutorialSteps();
        const safeIdx = Math.max(0, Math.min(steps.length - 1, index));
        this.state.tutorialStepIndex = safeIdx;
        const step = steps[safeIdx];

        document.querySelectorAll('.tutorial-spotlight').forEach(el => el.classList.remove('tutorial-spotlight'));

        if (typeof step.onEnter === 'function') {
            step.onEnter();
        }

        const targetEl = document.querySelector(step.selector);
        if (targetEl) {
            const parentTabSec = targetEl.closest('.tab-section[data-nav-tab]');
            if (parentTabSec) {
                this.setMobileTab(parentTabSec.getAttribute('data-nav-tab'));
            }
            targetEl.classList.add('tutorial-spotlight');
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        this.elements.tutorialStepBadge.textContent = `Paso ${safeIdx + 1} de ${steps.length}`;
        this.elements.tutorialProgressFill.style.width = `${((safeIdx + 1) / steps.length) * 100}%`;
        this.elements.tutorialTitle.textContent = step.title;
        this.elements.tutorialBody.textContent = step.body;
        this.elements.tutorialTip.textContent = step.tip;
        this.elements.tutorialPrevBtn.disabled = safeIdx === 0;
        this.elements.tutorialPrevBtn.style.opacity = safeIdx === 0 ? '0.45' : '1';
        this.elements.tutorialNextBtn.textContent = safeIdx === steps.length - 1 ? 'Finalizar ✓' : 'Siguiente →';
    },

    closeTutorial: function () {
        this.state.tutorialActive = false;
        document.querySelectorAll('.tutorial-spotlight').forEach(el => el.classList.remove('tutorial-spotlight'));
        this.elements.tutorialBackdrop.classList.add('hidden');
        this.elements.tutorialCard.classList.add('hidden');
        this.focusWorkflowSection('resolutions');
    },

    showMessage: function (message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast${type === 'error' ? ' toast-error' : type === 'success' ? ' toast-success' : ''}`;
        toast.textContent = message;
        this.elements.toastContainer.appendChild(toast);
        setTimeout(() => toast.remove(), 3200);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
