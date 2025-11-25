/**
 * Sistema de áudio espacial usando Web Audio API
 * Sons com efeitos sci-fi, reverb, filtros e modulação
 */
export class AudioSystem {
  constructor() {
    this.audioContext = null;
    this.reverbGain = null;
    this.musicGain = null;
    this.musicPlaying = false;
    this.init();
  }

  init() {
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.setupReverb();
    } catch (e) {
      console.log('Web Audio API não suportada, sons desabilitados');
      this.audioContext = null;
    }
  }

  setupReverb() {
    if (!this.audioContext) return;
    
    // Criar reverb usando convolução simples (delay feedback)
    this.reverbGain = this.audioContext.createGain();
    this.reverbGain.gain.value = 0.15; // Reverb sutil
    this.reverbGain.connect(this.audioContext.destination);
    
    // Criar ganho para música de fundo (volume bem baixo)
    this.musicGain = this.audioContext.createGain();
    this.musicGain.gain.value = 0.08; // Volume bem baixo (8%)
    this.musicGain.connect(this.audioContext.destination);
  }

  createReverbNode(source) {
    if (!this.audioContext || !this.reverbGain) return source;
    
    const delay = this.audioContext.createDelay(0.1);
    delay.delayTime.value = 0.05; // 50ms de delay
    
    const feedback = this.audioContext.createGain();
    feedback.gain.value = 0.3;
    
    const reverbGain = this.audioContext.createGain();
    reverbGain.gain.value = 0.2;
    
    source.connect(delay);
    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(reverbGain);
    reverbGain.connect(this.reverbGain);
    
    return reverbGain;
  }

  playSound(type) {
    if (!this.audioContext) return;
    
    try {
      switch(type) {
        case 'collect':
          this.playCollectSound();
          break;
        case 'shield':
          this.playShieldSound();
          break;
        case 'shieldHit':
          this.playShieldHitSound();
          break;
        case 'crash':
          this.playCrashSound();
          break;
        case 'levelUp':
          this.playLevelUpSound();
          break;
      }
    } catch (e) {
      // Ignorar erros de áudio
    }
  }

  // Som de coleta - bleep espacial ascendente
  playCollectSound() {
    const now = this.audioContext.currentTime;
    const duration = 0.2;
    
    // Oscilador principal (frequência ascendente)
    const osc1 = this.audioContext.createOscillator();
    const gain1 = this.audioContext.createGain();
    
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(600, now);
    osc1.frequency.exponentialRampToValueAtTime(1200, now + duration);
    
    gain1.gain.setValueAtTime(0, now);
    gain1.gain.linearRampToValueAtTime(0.3, now + 0.01);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    osc1.connect(gain1);
    gain1.connect(this.audioContext.destination);
    this.createReverbNode(gain1);
    
    // Harmônico superior (brilho)
    const osc2 = this.audioContext.createOscillator();
    const gain2 = this.audioContext.createGain();
    
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(1200, now);
    osc2.frequency.exponentialRampToValueAtTime(2400, now + duration);
    
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.linearRampToValueAtTime(0.15, now + 0.01);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + duration * 0.7);
    
    osc2.connect(gain2);
    gain2.connect(this.audioContext.destination);
    
    osc1.start(now);
    osc1.stop(now + duration);
    osc2.start(now);
    osc2.stop(now + duration * 0.7);
  }

  // Som de escudo - onda quadrada modulada (energia)
  playShieldSound() {
    const now = this.audioContext.currentTime;
    const duration = 0.4;
    
    // Oscilador principal (onda quadrada - som de energia)
    const osc1 = this.audioContext.createOscillator();
    const gain1 = this.audioContext.createGain();
    const filter1 = this.audioContext.createBiquadFilter();
    
    osc1.type = 'square';
    osc1.frequency.setValueAtTime(200, now);
    osc1.frequency.exponentialRampToValueAtTime(400, now + duration * 0.5);
    osc1.frequency.exponentialRampToValueAtTime(300, now + duration);
    
    filter1.type = 'lowpass';
    filter1.frequency.setValueAtTime(2000, now);
    filter1.Q.value = 1;
    
    gain1.gain.setValueAtTime(0, now);
    gain1.gain.linearRampToValueAtTime(0.25, now + 0.05);
    gain1.gain.setValueAtTime(0.25, now + duration * 0.6);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    osc1.connect(filter1);
    filter1.connect(gain1);
    gain1.connect(this.audioContext.destination);
    this.createReverbNode(gain1);
    
    // Oscilador de modulação (LFO para efeito pulsante)
    const lfo = this.audioContext.createOscillator();
    const lfoGain = this.audioContext.createGain();
    
    lfo.type = 'sine';
    lfo.frequency.value = 8; // 8Hz - pulso rápido
    
    lfoGain.gain.value = 50; // Modulação de frequência
    
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);
    
    lfo.start(now);
    lfo.stop(now + duration);
    
    osc1.start(now);
    osc1.stop(now + duration);
  }

  // Som de escudo atingido - impacto metálico
  playShieldHitSound() {
    const now = this.audioContext.currentTime;
    const duration = 0.15;
    
    // Ruído branco filtrado (impacto)
    const bufferSize = this.audioContext.sampleRate * duration;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.audioContext.createBufferSource();
    noise.buffer = buffer;
    
    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2000;
    filter.Q.value = 5;
    
    const gain = this.audioContext.createGain();
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioContext.destination);
    this.createReverbNode(gain);
    
    // Tom metálico adicional
    const osc = this.audioContext.createOscillator();
    const oscGain = this.audioContext.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + duration);
    
    oscGain.gain.setValueAtTime(0.2, now);
    oscGain.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    osc.connect(oscGain);
    oscGain.connect(this.audioContext.destination);
    
    noise.start(now);
    noise.stop(now + duration);
    osc.start(now);
    osc.stop(now + duration);
  }

  // Som de colisão - explosão espacial
  playCrashSound() {
    const now = this.audioContext.currentTime;
    const duration = 0.5;
    
    // Ruído branco (explosão)
    const bufferSize = this.audioContext.sampleRate * duration;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = this.audioContext.createBufferSource();
    noise.buffer = buffer;
    
    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(8000, now);
    filter.frequency.exponentialRampToValueAtTime(200, now + duration);
    
    const gain = this.audioContext.createGain();
    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.audioContext.destination);
    this.createReverbNode(gain);
    
    // Tom grave descendente (impacto)
    const osc1 = this.audioContext.createOscillator();
    const osc1Gain = this.audioContext.createGain();
    
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(150, now);
    osc1.frequency.exponentialRampToValueAtTime(50, now + duration);
    
    osc1Gain.gain.setValueAtTime(0.3, now);
    osc1Gain.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    osc1.connect(osc1Gain);
    osc1Gain.connect(this.audioContext.destination);
    
    // Harmônico médio (metal rangendo)
    const osc2 = this.audioContext.createOscillator();
    const osc2Gain = this.audioContext.createGain();
    
    osc2.type = 'square';
    osc2.frequency.setValueAtTime(300, now);
    osc2.frequency.exponentialRampToValueAtTime(100, now + duration * 0.6);
    
    osc2Gain.gain.setValueAtTime(0.2, now);
    osc2Gain.gain.exponentialRampToValueAtTime(0.01, now + duration * 0.6);
    
    osc2.connect(osc2Gain);
    osc2Gain.connect(this.audioContext.destination);
    
    noise.start(now);
    noise.stop(now + duration);
    osc1.start(now);
    osc1.stop(now + duration);
    osc2.start(now);
    osc2.stop(now + duration * 0.6);
  }

  // Som de level up - fanfarra espacial ascendente
  playLevelUpSound() {
    const now = this.audioContext.currentTime;
    const duration = 0.6;
    
    // Sequência de tons ascendentes (arpejo)
    const notes = [400, 500, 600, 800, 1000, 1200];
    const noteDuration = duration / notes.length;
    
    notes.forEach((freq, index) => {
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      const filter = this.audioContext.createBiquadFilter();
      
      osc.type = 'sine';
      osc.frequency.value = freq;
      
      filter.type = 'lowpass';
      filter.frequency.value = freq * 2;
      
      const startTime = now + (index * noteDuration);
      const endTime = startTime + noteDuration * 0.8;
      
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.25, startTime + 0.01);
      gain.gain.setValueAtTime(0.25, endTime - 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, endTime);
      
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioContext.destination);
      this.createReverbNode(gain);
      
      osc.start(startTime);
      osc.stop(endTime);
    });
    
    // Tom final brilhante
    const finalOsc = this.audioContext.createOscillator();
    const finalGain = this.audioContext.createGain();
    
    finalOsc.type = 'triangle';
    finalOsc.frequency.setValueAtTime(1500, now + duration * 0.7);
    finalOsc.frequency.exponentialRampToValueAtTime(2000, now + duration);
    
    finalGain.gain.setValueAtTime(0, now + duration * 0.7);
    finalGain.gain.linearRampToValueAtTime(0.3, now + duration * 0.75);
    finalGain.gain.exponentialRampToValueAtTime(0.01, now + duration);
    
    finalOsc.connect(finalGain);
    finalGain.connect(this.audioContext.destination);
    this.createReverbNode(finalGain);
    
    finalOsc.start(now + duration * 0.7);
    finalOsc.stop(now + duration);
  }

  // Trilha sonora arcade de fundo (loop infinito)
  startBackgroundMusic() {
    if (!this.audioContext || !this.musicGain || this.musicPlaying) return;
    
    this.musicPlaying = true;
    this.playMusicLoop();
  }

  stopBackgroundMusic() {
    this.musicPlaying = false;
  }

  setMusicVolume(volume) {
    if (this.musicGain) {
      this.musicGain.gain.value = Math.max(0, Math.min(1, volume));
    }
  }

  playMusicLoop() {
    if (!this.musicPlaying || !this.audioContext || !this.musicGain) return;
    
    const now = this.audioContext.currentTime;
    const tempo = 120; // BPM
    const beatDuration = 60 / tempo; // Duração de uma batida em segundos
    const loopDuration = beatDuration * 16; // 16 batidas = 1 loop
    
    // Padrão de acordes (baixo)
    const bassNotes = [
      { freq: 110, beats: [0, 4, 8, 12] }, // A2
      { freq: 123, beats: [2, 6, 10, 14] }, // B2
      { freq: 98, beats: [1, 5, 9, 13] },   // G2
      { freq: 110, beats: [3, 7, 11, 15] }  // A2
    ];
    
    // Melodia principal (lead)
    const melodyNotes = [
      { freq: 440, beat: 0, duration: 0.5 },   // A4
      { freq: 494, beat: 1, duration: 0.5 },   // B4
      { freq: 523, beat: 2, duration: 0.5 },  // C5
      { freq: 587, beat: 3, duration: 0.5 },   // D5
      { freq: 659, beat: 4, duration: 0.5 },   // E5
      { freq: 587, beat: 5, duration: 0.5 },   // D5
      { freq: 523, beat: 6, duration: 0.5 },  // C5
      { freq: 494, beat: 7, duration: 0.5 },  // B4
      { freq: 440, beat: 8, duration: 0.5 },   // A4
      { freq: 392, beat: 9, duration: 0.5 },   // G4
      { freq: 440, beat: 10, duration: 0.5 },  // A4
      { freq: 494, beat: 11, duration: 0.5 },  // B4
      { freq: 523, beat: 12, duration: 0.5 }, // C5
      { freq: 494, beat: 13, duration: 0.5 }, // B4
      { freq: 440, beat: 14, duration: 0.5 },  // A4
      { freq: 392, beat: 15, duration: 0.5 }  // G4
    ];
    
    // Tocar baixo (ondas quadradas - som arcade)
    bassNotes.forEach(bass => {
      bass.beats.forEach(beat => {
        const startTime = now + (beat * beatDuration);
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();
        
        osc.type = 'square';
        osc.frequency.value = bass.freq;
        
        filter.type = 'lowpass';
        filter.frequency.value = 300;
        
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.15, startTime + 0.01);
        gain.gain.setValueAtTime(0.15, startTime + beatDuration * 0.8);
        gain.gain.exponentialRampToValueAtTime(0.01, startTime + beatDuration);
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.musicGain);
        
        osc.start(startTime);
        osc.stop(startTime + beatDuration);
      });
    });
    
    // Tocar melodia (ondas triangulares - som mais suave)
    melodyNotes.forEach(note => {
      const startTime = now + (note.beat * beatDuration);
      const endTime = startTime + (note.duration * beatDuration);
      
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();
      const filter = this.audioContext.createBiquadFilter();
      
      osc.type = 'triangle';
      osc.frequency.value = note.freq;
      
      filter.type = 'lowpass';
      filter.frequency.value = note.freq * 3;
      
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.12, startTime + 0.02);
      gain.gain.setValueAtTime(0.12, endTime - 0.05);
      gain.gain.exponentialRampToValueAtTime(0.01, endTime);
      
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      
      osc.start(startTime);
      osc.stop(endTime);
    });
    
    // Bateria simples (ruído filtrado)
    const drumBeats = [0, 4, 8, 12];
    drumBeats.forEach(beat => {
      const startTime = now + (beat * beatDuration);
      const bufferSize = this.audioContext.sampleRate * 0.1;
      const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = this.audioContext.createBufferSource();
      noise.buffer = buffer;
      
      const filter = this.audioContext.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 200;
      filter.Q.value = 2;
      
      const gain = this.audioContext.createGain();
      gain.gain.setValueAtTime(0.08, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.1);
      
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);
      
      noise.start(startTime);
      noise.stop(startTime + 0.1);
    });
    
    // Agendar próximo loop
    setTimeout(() => {
      if (this.musicPlaying) {
        this.playMusicLoop();
      }
    }, loopDuration * 1000);
  }
}
