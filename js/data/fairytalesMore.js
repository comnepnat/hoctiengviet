/**
 * 6 Truyện Cổ Tích Bổ Sung (mỗi truyện ~5 phút)
 * 3 cổ tích Việt Nam (Cóc Kiện Trời, Tích Chu, Sự Tích Hồ Gươm) & 3 truyện thế giới
 * (Sư Tử Và Chuột Nhắt, Cô Bé Tóc Vàng Và Ba Chú Gấu, Cô Gà Mái Đỏ) — kể lại dịu dàng, nhiều từ tượng thanh.
 */

export const MORE_FAIRY_TALES = [
  /* =========================================================================
     17. CÓC KIỆN TRỜI — Cổ tích Việt Nam
     ========================================================================= */
  {
    id: 'coc-kien-troi',
    title: 'Chú Cóc Tía Đi Xin Mưa',
    shortTitle: 'Cóc Kiện Trời',
    origin: 'vietnam',
    originLabel: 'Cổ tích Việt Nam',
    bedtimeFriendly: false,
    readMinutes: 5,
    moralTag: '🐸 Dũng cảm & đoàn kết',
    hook: 'Trời nắng mãi không mưa, chú Cóc nhỏ rủ các bạn lên tận nhà Ông Trời gõ trống "tùng tùng" xin mưa!',
    image: './assets/images/fairy-coc-kien-troi.svg',
    themeColor: '#EAF4EC',
    accentColor: '#4E7D5A',
    pages: [
      {
        title: 'Trời nắng mãi, không có mưa',
        emoji: '☀️',
        sfx: 'wind',
        paragraphs: [
          'Ngày xửa ngày xưa, có một năm trời nắng chang chang suốt mấy tháng liền. Ao hồ cạn nước, cây lúa ngoài đồng héo rũ, các bạn chim không còn hót líu lo nữa.',
          'Bên bờ ao khô có chú Cóc tía da sần sùi, bé xíu thôi nhưng rất gan dạ. Cóc nhìn cánh đồng khát nước mà thương quá.',
          'Cóc nói: "Ông Trời quên làm mưa rồi! Mình phải lên nhà Ông Trời nhắc ông mới được!"'
        ],
        funPhrase: 'Nắng quá! Nóng quá! Mưa ơi mau về!',
        echoWord: 'Mưa ơi',
        parentPrompt: {
          '18-24': 'Lấy tay quạt quạt và nói cùng bé: "Nóng quá! Nóng!"',
          '24-30': 'Hỏi bé: "Cây lúa cần gì để lớn nhỉ?" (Cần nước!).',
          '30-36': 'Trò chuyện: "Khi trời không mưa lâu ngày thì cây cối và các con vật sẽ thế nào?"'
        }
      },
      {
        title: 'Cóc rủ các bạn cùng đi',
        emoji: '🐸',
        sfx: 'bounce',
        paragraphs: [
          'Cóc nhảy "tõm, tõm" lên đường. Đi một đoạn, Cóc gặp bác Cua càng to, cô Ong vàng, anh Cáo, chú Gấu và bác Cọp.',
          'Nghe Cóc kể chuyện, ai cũng gật gù: "Đúng rồi, ai cũng đang khát nước. Chúng tớ đi cùng Cóc!"',
          'Thế là cả đoàn vui vẻ lên đường, người bò ngang, người bay vo ve, người bước thình thịch, cùng nhau đi tới nhà Ông Trời.'
        ],
        funPhrase: 'Tõm tõm! Vo ve! Thình thịch! Cùng đi nào!',
        echoWord: 'Cùng đi',
        parentPrompt: {
          '18-24': 'Cùng bé nhảy như Cóc: "Tõm! Tõm!"',
          '24-30': 'Đếm các bạn đi cùng Cóc: Cua, Ong, Cáo, Gấu, Cọp.',
          '30-36': 'Hỏi bé: "Vì sao các bạn lại muốn đi cùng chú Cóc?"'
        }
      },
      {
        title: 'Tùng tùng tùng! Cóc gõ trống',
        emoji: '🥁',
        sfx: 'drum',
        paragraphs: [
          'Tới cổng nhà Ông Trời, Cóc thấy một chiếc trống thật to. Cóc nhảy lên, lấy hết sức gõ: "Tùng! Tùng! Tùng!"',
          'Ông Trời đang ngủ trưa giật mình thức dậy, sai chú Gà trống, chú Chó và Thần Sấm ra xem ai làm ồn.',
          'Các bạn của Cóc đã chuẩn bị sẵn: cô Ong bay vo ve, bác Cua kẹp nhẹ một cái, anh Gấu đứng chắn cửa. Các chú lính của Ông Trời lúng túng, đành mời Cóc vào nhà.'
        ],
        funPhrase: 'Tùng! Tùng! Tùng! Ông Trời ơi, dậy đi!',
        echoWord: 'Tùng tùng',
        parentPrompt: {
          '18-24': 'Vỗ tay lên bàn làm trống cùng bé: "Tùng! Tùng!"',
          '24-30': 'Hỏi bé: "Cóc gõ cái gì để gọi Ông Trời?" (Cái trống!).',
          '30-36': 'Khen các bạn biết giúp nhau: "Mỗi bạn giỏi một việc, cùng nhau thì làm được việc lớn."'
        }
      },
      {
        title: 'Cóc nói chuyện với Ông Trời',
        emoji: '☁️',
        sfx: 'magic',
        paragraphs: [
          'Ông Trời nhìn chú Cóc bé xíu, ngạc nhiên hỏi: "Cóc nhỏ thế kia, lên đây có việc gì?"',
          'Cóc đứng thẳng, nói rõ ràng: "Thưa Ông Trời, ông quên làm mưa lâu quá. Cây cối, con vật dưới đất đều đang khát nước ạ!"',
          'Ông Trời nghe xong thì gãi đầu: "Ôi, ông quên thật! Cảm ơn Cóc đã nhắc ông. Ông làm mưa ngay đây!"'
        ],
        funPhrase: 'Ông Trời ơi, làm mưa đi ạ!',
        echoWord: 'Làm mưa',
        parentPrompt: {
          '18-24': 'Chỉ lên trời và nói với bé: "Trời! Mây!"',
          '24-30': 'Mời bé nói lễ phép như Cóc: "Thưa ông ạ!"',
          '30-36': 'Hỏi bé: "Cóc bé xíu mà dám nói với Ông Trời, Cóc có dũng cảm không?"'
        }
      },
      {
        title: 'Mưa rơi tí tách khắp nơi',
        emoji: '🌧️',
        sfx: 'rain',
        paragraphs: [
          'Lát sau, mây đen kéo về, mưa rơi "tí tách, tí tách" rồi "rào rào, rào rào". Ao hồ đầy nước, cây lúa xanh tươi trở lại.',
          'Ông Trời hứa: "Từ nay, hễ thấy Cóc nghiến răng ken két là ông biết dưới đất cần mưa, ông sẽ cho mưa xuống ngay."',
          'Vì thế mà ngày nay, ông bà vẫn hay nói: "Con cóc là cậu ông trời". Cả đoàn bạn bè vui vẻ về nhà, nhảy múa dưới mưa mát lành.'
        ],
        funPhrase: 'Tí tách! Rào rào! Mưa về rồi!',
        echoWord: 'Tí tách',
        parentPrompt: {
          '18-24': 'Lắc lắc ngón tay như mưa rơi: "Tí tách, tí tách!"',
          '24-30': 'Hỏi bé: "Mưa rơi kêu thế nào nhỉ?"',
          '30-36': 'Kể cho bé câu ông bà hay nói: "Con cóc là cậu ông trời".'
        }
      }
    ],
    ending: {
      moral: 'Dù nhỏ bé, nếu dũng cảm, lễ phép và biết đoàn kết cùng bạn bè, bé cũng làm được những việc thật lớn.',
      questions: ['Con thích bạn nào đi cùng chú Cóc nhất?', 'Mưa rơi kêu thế nào, con nói lại cho ba mẹ nghe nhé?']
    }
  },

  /* =========================================================================
     18. TÍCH CHU — Cổ tích Việt Nam
     ========================================================================= */
  {
    id: 'tich-chu',
    title: 'Tích Chu Và Bà Hóa Chim',
    shortTitle: 'Tích Chu',
    origin: 'vietnam',
    originLabel: 'Cổ tích Việt Nam',
    bedtimeFriendly: true,
    readMinutes: 5,
    moralTag: '💛 Thương ông bà',
    hook: 'Bà khát nước mà Tích Chu mải chơi… Bà hóa thành chim bay đi, Tích Chu phải vượt núi tìm nước suối tiên.',
    image: './assets/images/fairy-tich-chu.svg',
    themeColor: '#E9F3FA',
    accentColor: '#4981AA',
    pages: [
      {
        title: 'Bà thương Tích Chu nhất',
        emoji: '👵',
        sfx: 'warm',
        paragraphs: [
          'Ngày xưa, có cậu bé tên là Tích Chu sống cùng bà. Bà thương Tích Chu lắm. Có gì ngon bà cũng để dành cho cháu.',
          'Trời nóng, bà quạt cho cháu ngủ. Trời lạnh, bà ôm cháu thật chặt cho ấm.',
          'Tích Chu lớn lên, nhưng cậu chỉ thích chạy đi chơi với bạn bè suốt ngày, ít khi ở nhà với bà.'
        ],
        funPhrase: 'Bà ơi, bà thương cháu nhất!',
        echoWord: 'Bà ơi',
        parentPrompt: {
          '18-24': 'Ôm bé và nói: "Bà thương! Ôm bà!"',
          '24-30': 'Hỏi bé: "Bà làm gì khi trời nóng?" (Quạt cho cháu!).',
          '30-36': 'Hỏi bé: "Ông bà của con hay làm gì cho con?"'
        }
      },
      {
        title: 'Bà khát nước quá',
        emoji: '💧',
        sfx: 'water',
        paragraphs: [
          'Một trưa hè nắng to, bà bị ốm, nằm trên giường. Bà khát nước quá, bà gọi khẽ: "Tích Chu ơi, cho bà ngụm nước!"',
          'Nhưng Tích Chu đang mải chơi ngoài đồng, không nghe thấy. Bà gọi mãi, gọi mãi: "Tích Chu ơi… nước…"',
          'Bà khát quá, người bà nhẹ dần, nhẹ dần rồi hóa thành một con chim nhỏ, vỗ cánh bay ra cửa sổ.'
        ],
        funPhrase: 'Bà khát nước! Ai mang nước cho bà?',
        echoWord: 'Nước',
        parentPrompt: {
          '18-24': 'Giả vờ uống nước cùng bé: "Uống nước! Ực ực!"',
          '24-30': 'Hỏi bé: "Bà cần gì?" (Cần nước!).',
          '30-36': 'Hỏi bé: "Khi ông bà bị ốm, con có thể làm gì giúp ông bà?"'
        }
      },
      {
        title: 'Tích Chu đi tìm bà',
        emoji: '🐦',
        sfx: 'bird',
        paragraphs: [
          'Tích Chu về nhà, không thấy bà đâu, chỉ thấy một con chim nhỏ bay trên trời, kêu "Cúc cu… cúc cu…".',
          'Tích Chu hiểu ra, cậu khóc òa: "Bà ơi, bà ơi! Cháu xin lỗi bà! Bà về với cháu đi!"',
          'Chim bà nói: "Bà khát nước quá, bà phải bay đi tìm nước. Cháu ở nhà ngoan nhé!" Rồi chim bay xa dần.'
        ],
        funPhrase: 'Bà ơi, cháu xin lỗi bà!',
        echoWord: 'Xin lỗi',
        parentPrompt: {
          '18-24': 'Vẫy tay lên trời: "Chim bay! Bay bay!"',
          '24-30': 'Mời bé nói theo: "Cháu xin lỗi bà!"',
          '30-36': 'Hỏi bé: "Vì sao Tích Chu buồn và xin lỗi bà?"'
        }
      },
      {
        title: 'Nước suối tiên trên núi cao',
        emoji: '⛰️',
        sfx: 'magic',
        paragraphs: [
          'Một bà tiên hiện ra, dịu dàng nói: "Muốn bà trở lại, cháu phải lên núi cao lấy nước suối tiên cho bà uống."',
          'Tích Chu không ngại xa. Cậu leo dốc, lội suối, đi mãi, đi mãi. Chân mỏi lắm nhưng cậu vẫn bước tiếp vì thương bà.',
          'Cuối cùng, Tích Chu đến được dòng suối trong vắt, "róc rách, róc rách". Cậu cẩn thận múc đầy một bầu nước mát.'
        ],
        funPhrase: 'Róc rách, róc rách! Nước suối mát quá!',
        echoWord: 'Róc rách',
        parentPrompt: {
          '18-24': 'Làm động tác leo núi cùng bé: "Leo, leo! Cao quá!"',
          '24-30': 'Hỏi bé: "Tích Chu đi lấy gì cho bà?" (Nước suối!).',
          '30-36': 'Khen Tích Chu: "Đường xa mà Tích Chu vẫn cố gắng, vì Tích Chu thương bà."'
        }
      },
      {
        title: 'Bà ơi, bà uống nước đi',
        emoji: '🏡',
        sfx: 'celebrate',
        paragraphs: [
          'Tích Chu chạy về, gọi to: "Bà ơi, bà uống nước đi!" Chim nhỏ bay xuống, uống một ngụm nước suối tiên.',
          'Thế là chim nhỏ biến lại thành bà! Bà ôm Tích Chu vào lòng, hai bà cháu cười thật vui.',
          'Từ đó, Tích Chu luôn ở bên bà, rót nước, quạt mát cho bà. Bà khỏe lại, hai bà cháu sống vui vẻ bên nhau.'
        ],
        funPhrase: 'Bà về rồi! Cháu thương bà lắm!',
        echoWord: 'Thương bà',
        parentPrompt: {
          '18-24': 'Ôm bé thật chặt: "Ôm bà! Thương bà!"',
          '24-30': 'Mời bé đưa cốc nước giả vờ cho ba mẹ: "Mời mẹ uống nước!"',
          '30-36': 'Hỏi bé: "Hôm nay con sẽ làm gì để ông bà vui?"'
        }
      }
    ],
    ending: {
      moral: 'Ông bà, cha mẹ luôn yêu thương bé. Bé hãy quan tâm, giúp đỡ người thân mỗi ngày, đừng mải chơi quên mất mọi người nhé.',
      questions: ['Con sẽ mang gì cho bà khi bà khát nước?', 'Con nói "Con thương bà" thật to nào!']
    }
  },

  /* =========================================================================
     19. SỰ TÍCH HỒ GƯƠM — Cổ tích Việt Nam
     ========================================================================= */
  {
    id: 'su-tich-ho-guom',
    title: 'Rùa Vàng Và Thanh Gươm Thần',
    shortTitle: 'Sự Tích Hồ Gươm',
    origin: 'vietnam',
    originLabel: 'Cổ tích Việt Nam',
    bedtimeFriendly: true,
    readMinutes: 5,
    moralTag: '🐢 Giữ lời hứa',
    hook: 'Lưỡi gươm dưới lưới cá, chuôi gươm trên ngọn cây đa, và cụ Rùa Vàng nhô lên giữa hồ xanh.',
    image: './assets/images/fairy-ho-guom.svg',
    themeColor: '#FDF4DE',
    accentColor: '#C58A21',
    pages: [
      {
        title: 'Lưỡi gươm trong lưới cá',
        emoji: '🎣',
        sfx: 'splash',
        paragraphs: [
          'Ngày xưa, ở vùng Thanh Hóa có bác đánh cá tên là Lê Thận. Một đêm, bác thả lưới xuống sông, kéo lên thấy nặng trĩu.',
          'Bác mừng rỡ, nhưng trong lưới không phải cá mà là một thanh sắt dài. Bác thả xuống sông, kéo lên lần nữa, lại gặp thanh sắt ấy!',
          'Bác cầm lên soi dưới ánh đèn, thì ra đó là một lưỡi gươm sáng lấp lánh, có khắc hai chữ "Thuận Thiên".'
        ],
        funPhrase: 'Kéo lưới nào! Ồ, lấp lánh quá!',
        echoWord: 'Kéo lưới',
        parentPrompt: {
          '18-24': 'Làm động tác kéo lưới cùng bé: "Kéo! Kéo!"',
          '24-30': 'Hỏi bé: "Bác đánh cá kéo lên được cái gì?" (Lưỡi gươm!).',
          '30-36': 'Hỏi bé: "Bác thả xuống mấy lần mà vẫn gặp lưỡi gươm nhỉ?"'
        }
      },
      {
        title: 'Chuôi gươm trên ngọn cây đa',
        emoji: '🌳',
        sfx: 'sparkle',
        paragraphs: [
          'Một hôm, ông Lê Lợi đi qua khu rừng, bỗng thấy ánh sáng lạ lấp lánh trên ngọn cây đa.',
          'Ông trèo lên xem, thì ra là một chuôi gươm nạm ngọc thật đẹp. Ông cẩn thận mang chuôi gươm về nhà.',
          'Khi đặt lưỡi gươm của bác Lê Thận vào chuôi gươm ấy — "cạch!" — vừa khít như được làm cho nhau.'
        ],
        funPhrase: 'Cạch! Vừa khít luôn!',
        echoWord: 'Vừa khít',
        parentPrompt: {
          '18-24': 'Ghép hai bàn tay lại với nhau và nói: "Cạch! Vừa rồi!"',
          '24-30': 'Hỏi bé: "Chuôi gươm nằm ở đâu?" (Trên cây đa!).',
          '30-36': 'Cùng bé chơi ghép đồ: nắp hộp với hộp, chiếc giày với chân.'
        }
      },
      {
        title: 'Gươm thần giúp bảo vệ quê hương',
        emoji: '⚔️',
        sfx: 'horse',
        paragraphs: [
          'Lúc ấy, có giặc từ nơi xa kéo đến làm dân làng khổ cực. Ông Lê Lợi cầm gươm thần, cùng mọi người đứng lên bảo vệ quê hương.',
          'Có gươm thần, nghĩa quân càng thêm sức mạnh. Ngựa phi "lộc cộc, lộc cộc", cờ bay phấp phới.',
          'Cuối cùng, giặc phải rút về nước. Làng quê lại bình yên, đồng lúa lại xanh mướt, trẻ con lại nô đùa vui vẻ.'
        ],
        funPhrase: 'Lộc cộc, lộc cộc! Quê hương bình yên rồi!',
        echoWord: 'Bình yên',
        parentPrompt: {
          '18-24': 'Bập môi kêu tiếng ngựa chạy: "Lộc cộc, lộc cộc!"',
          '24-30': 'Hỏi bé: "Ông Lê Lợi cưỡi con gì?" (Con ngựa!).',
          '30-36': 'Giải thích nhẹ: mọi người cùng nhau giữ cho làng quê yên vui.'
        }
      },
      {
        title: 'Rùa Vàng nhô lên giữa hồ',
        emoji: '🐢',
        sfx: 'water',
        paragraphs: [
          'Một ngày đẹp trời, vua Lê Lợi ngồi thuyền dạo chơi trên hồ Tả Vọng. Mặt hồ xanh biếc, gió thổi mát rượi.',
          'Bỗng có một cụ Rùa Vàng to lớn nhô đầu lên mặt nước, nói thật hiền: "Xin bệ hạ hoàn lại gươm thần cho Long Vương."',
          'Vua hiểu rằng gươm thần chỉ cho mượn để bảo vệ quê hương. Nay đất nước đã bình yên, đến lúc phải trả lại rồi.'
        ],
        funPhrase: 'Cụ Rùa Vàng ơi, chào cụ!',
        echoWord: 'Rùa Vàng',
        parentPrompt: {
          '18-24': 'Rụt cổ vào rồi thò cổ ra như rùa: "Rùa! Ló đầu!"',
          '24-30': 'Hỏi bé: "Con gì nhô lên giữa hồ?" (Con rùa!).',
          '30-36': 'Hỏi bé: "Mượn đồ của bạn xong thì mình phải làm gì nhỉ?"'
        }
      },
      {
        title: 'Hồ Hoàn Kiếm — hồ trả gươm',
        emoji: '🏞️',
        sfx: 'chime',
        paragraphs: [
          'Vua Lê Lợi nâng thanh gươm lên, trao lại cho cụ Rùa. Cụ Rùa ngậm gươm, lặn xuống nước, "tõm" một cái, để lại những vòng sóng tròn lan rộng.',
          'Từ đó, hồ Tả Vọng được gọi là hồ Hoàn Kiếm, nghĩa là "hồ trả gươm", hay còn gọi là Hồ Gươm.',
          'Ngày nay, Hồ Gươm vẫn xanh biếc giữa lòng Hà Nội, có Tháp Rùa nhỏ xinh soi bóng trên mặt nước.'
        ],
        funPhrase: 'Tõm! Cảm ơn cụ Rùa nhé!',
        echoWord: 'Hồ Gươm',
        parentPrompt: {
          '18-24': 'Vẫy tay chào: "Tạm biệt cụ Rùa!"',
          '24-30': 'Vẽ vòng tròn trên tay bé như sóng nước: "Tròn, tròn!"',
          '30-36': 'Kể cho bé nghe: Hồ Gươm ở Hà Nội, có Tháp Rùa giữa hồ.'
        }
      }
    ],
    ending: {
      moral: 'Mượn đồ thì phải trả, đã hứa thì phải giữ lời. Bé ngoan luôn trả lại đồ cho bạn và nói "cảm ơn" nhé.',
      questions: ['Cụ Rùa Vàng sống ở đâu nhỉ?', 'Khi mượn đồ chơi của bạn, chơi xong con sẽ làm gì?']
    }
  },

  /* =========================================================================
     20. SƯ TỬ VÀ CHUỘT NHẮT — Ngụ ngôn Aesop
     ========================================================================= */
  {
    id: 'su-tu-va-chuot',
    title: 'Sư Tử Và Chuột Nhắt Tí Hon',
    shortTitle: 'Sư Tử Và Chuột',
    origin: 'world',
    originLabel: 'Ngụ ngôn Aesop',
    bedtimeFriendly: true,
    readMinutes: 4,
    moralTag: '🤝 Nhỏ bé cũng giúp được',
    hook: 'Sư Tử to lớn tha cho Chuột Nhắt tí hon — rồi một ngày, Chuột lại cứu Sư Tử thoát khỏi tấm lưới!',
    image: './assets/images/fairy-su-tu-chuot.svg',
    themeColor: '#FDF4DE',
    accentColor: '#C58A21',
    pages: [
      {
        title: 'Sư Tử ngủ trưa',
        emoji: '🦁',
        sfx: 'lullaby',
        paragraphs: [
          'Trong khu rừng xanh, có bác Sư Tử to lớn, bờm vàng óng như mặt trời. Trưa nào bác cũng nằm ngủ dưới gốc cây: "Khò… khò…"',
          'Gần đó, có một bạn Chuột Nhắt tí hon, lông xám, đuôi dài, chạy "lích chích, lích chích" đi tìm hạt ăn.',
          'Chuột mải chạy, không nhìn đường, leo tót lên… mũi của bác Sư Tử!'
        ],
        funPhrase: 'Khò khò! Suỵt, Sư Tử đang ngủ!',
        echoWord: 'Khò khò',
        parentPrompt: {
          '18-24': 'Nhắm mắt giả vờ ngủ cùng bé: "Khò khò!"',
          '24-30': 'Hỏi bé: "Ai to? Ai nhỏ?" (Sư Tử to, Chuột nhỏ!).',
          '30-36': 'Hỏi bé: "Nếu ai đó đang ngủ thì mình nên đi nhẹ hay chạy ầm ầm?"'
        }
      },
      {
        title: 'Xin bác tha cho cháu',
        emoji: '🐭',
        sfx: 'knock',
        paragraphs: [
          'Sư Tử hắt xì một cái "Hắt xì!" rồi tỉnh dậy, giơ bàn chân to tóm lấy Chuột Nhắt.',
          'Chuột run run nói: "Bác Sư Tử ơi, cháu xin lỗi! Bác tha cho cháu, sau này cháu sẽ giúp lại bác."',
          'Sư Tử bật cười "Ha ha!": "Chuột bé tí thế kia mà giúp được ta à?" Nhưng bác vẫn nhẹ nhàng thả Chuột đi.'
        ],
        funPhrase: 'Hắt xì! Cháu xin lỗi bác ạ!',
        echoWord: 'Xin lỗi',
        parentPrompt: {
          '18-24': 'Cùng bé giả vờ hắt xì: "Hắt xì!" rồi cười.',
          '24-30': 'Mời bé nói theo: "Cháu xin lỗi ạ!"',
          '30-36': 'Hỏi bé: "Bác Sư Tử có tốt bụng không? Vì sao?"'
        }
      },
      {
        title: 'Sư Tử bị mắc lưới',
        emoji: '🕸️',
        sfx: 'drum',
        paragraphs: [
          'Mấy hôm sau, Sư Tử đi dạo trong rừng, không may bước vào một tấm lưới dây thừng. Lưới quấn chặt lấy bác.',
          'Sư Tử vùng vẫy mãi mà không thoát ra được. Bác gầm lên: "Grừ… grừ… Ai giúp tôi với!"',
          'Tiếng gầm vang khắp khu rừng, bay tới tận cái hang nhỏ của Chuột Nhắt.'
        ],
        funPhrase: 'Grừ grừ! Ai giúp tôi với!',
        echoWord: 'Giúp với',
        parentPrompt: {
          '18-24': 'Gầm nhỏ cùng bé như sư tử: "Grừ!"',
          '24-30': 'Hỏi bé: "Sư Tử bị mắc vào cái gì?" (Cái lưới!).',
          '30-36': 'Hỏi bé: "Khi cần giúp đỡ, mình nói thế nào nhỉ?" (Giúp con với!).'
        }
      },
      {
        title: 'Chuột gặm dây, tách tách',
        emoji: '🦷',
        sfx: 'crunch',
        paragraphs: [
          'Chuột Nhắt nghe thấy, chạy ngay tới: "Bác Sư Tử ơi, đừng lo, có cháu đây!"',
          'Chuột dùng hàm răng nhỏ xíu mà sắc của mình gặm từng sợi dây: "Tách, tách, tách!" Gặm mãi, gặm mãi.',
          'Từng sợi dây đứt dần, và tấm lưới mở ra. Sư Tử bước ra ngoài, tự do rồi!'
        ],
        funPhrase: 'Tách tách tách! Chuột gặm giỏi quá!',
        echoWord: 'Tách tách',
        parentPrompt: {
          '18-24': 'Lách cách răng nhẹ cùng bé: "Tách tách tách!"',
          '24-30': 'Hỏi bé: "Chuột dùng cái gì để gặm dây?" (Cái răng!).',
          '30-36': 'Hỏi bé: "Bé nhỏ có giúp được người lớn không? Con đã giúp ba mẹ việc gì?"'
        }
      },
      {
        title: 'Hai người bạn thân',
        emoji: '💛',
        sfx: 'hug',
        paragraphs: [
          'Sư Tử cúi xuống, cảm động nói: "Cảm ơn Chuột nhé! Ta đã sai khi nghĩ bạn nhỏ thì không giúp được gì."',
          'Chuột cười tít mắt: "Bác tha cho cháu, cháu giúp lại bác. Mình là bạn mà!"',
          'Từ đó, Sư Tử to lớn và Chuột Nhắt tí hon trở thành đôi bạn thân, ngày nào cũng cùng nhau dạo chơi trong rừng.'
        ],
        funPhrase: 'Cảm ơn bạn! Mình là bạn thân!',
        echoWord: 'Cảm ơn',
        parentPrompt: {
          '18-24': 'Ôm bé: "Bạn thân! Ôm!"',
          '24-30': 'Mời bé nói: "Cảm ơn bạn!"',
          '30-36': 'Hỏi bé: "Bạn thân của con là ai? Con hay chơi gì với bạn?"'
        }
      }
    ],
    ending: {
      moral: 'Dù bé nhỏ, ai cũng có thể giúp đỡ người khác. Đối xử tốt với mọi người, bé sẽ có thêm nhiều bạn tốt.',
      questions: ['Chuột Nhắt đã giúp Sư Tử bằng cách nào?', 'Hôm nay con giúp ba mẹ một việc nhỏ nhé?']
    }
  },

  /* =========================================================================
     21. CÔ BÉ TÓC VÀNG VÀ BA CHÚ GẤU — Truyện Anh
     ========================================================================= */
  {
    id: 'toc-vang-ba-chu-gau',
    title: 'Cô Bé Tóc Vàng Và Ba Chú Gấu',
    shortTitle: 'Tóc Vàng & Ba Chú Gấu',
    origin: 'world',
    originLabel: 'Cổ tích Anh',
    bedtimeFriendly: true,
    readMinutes: 5,
    moralTag: '🙏 Hỏi trước khi lấy',
    hook: 'Bát cháo to, bát cháo vừa, bát cháo nhỏ… Cô bé Tóc Vàng lạc vào ngôi nhà xinh của ba chú gấu.',
    image: './assets/images/fairy-toc-vang.svg',
    themeColor: '#FBECE6',
    accentColor: '#C86247',
    pages: [
      {
        title: 'Ba chú gấu đi dạo',
        emoji: '🐻',
        sfx: 'warm',
        paragraphs: [
          'Trong ngôi nhà gỗ nhỏ giữa rừng, có ba chú gấu: Bố Gấu to ơi là to, Mẹ Gấu vừa vừa, và Gấu Con bé xíu.',
          'Sáng nay, Mẹ Gấu nấu ba bát cháo thơm phức: bát to cho Bố, bát vừa cho Mẹ, bát nhỏ cho Gấu Con.',
          'Cháo còn nóng quá, "phù phù", nên cả nhà gấu đi dạo một vòng trong rừng chờ cháo nguội.'
        ],
        funPhrase: 'To, vừa, nhỏ! Phù phù, nóng quá!',
        echoWord: 'Phù phù',
        parentPrompt: {
          '18-24': 'Thổi phù phù cùng bé như thổi cháo nóng.',
          '24-30': 'Chỉ tranh: "Bố Gấu to, Gấu Con nhỏ."',
          '30-36': 'Cùng bé xếp 3 đồ vật từ to đến nhỏ.'
        }
      },
      {
        title: 'Ba bát cháo',
        emoji: '🥣',
        sfx: 'gulp',
        paragraphs: [
          'Có một cô bé tóc vàng óng đi lạc trong rừng. Cô thấy ngôi nhà nhỏ, cửa mở, liền bước vào mà không gõ cửa.',
          'Tóc Vàng thấy ba bát cháo. Cô nếm bát to: "Nóng quá!" Nếm bát vừa: "Nguội quá!" Nếm bát nhỏ: "A, vừa ăn!"',
          'Thế là cô bé ăn hết sạch bát cháo nhỏ của Gấu Con: "Măm măm!"'
        ],
        funPhrase: 'Nóng quá! Nguội quá! Vừa ăn!',
        echoWord: 'Vừa ăn',
        parentPrompt: {
          '18-24': 'Giả vờ ăn cháo: "Măm măm! Ngon!"',
          '24-30': 'Hỏi bé: "Bát nào vừa ăn nhỉ?" (Bát nhỏ!).',
          '30-36': 'Hỏi bé: "Vào nhà người khác, mình phải làm gì trước?" (Gõ cửa, xin phép!).'
        }
      },
      {
        title: 'Ba chiếc ghế',
        emoji: '🪑',
        sfx: 'knock',
        paragraphs: [
          'Ăn xong, Tóc Vàng muốn ngồi nghỉ. Cô ngồi ghế to: "Cứng quá!" Ngồi ghế vừa: "Mềm quá!"',
          'Cô ngồi lên chiếc ghế nhỏ xíu của Gấu Con: "A, vừa quá!" Nhưng cô bé đung đưa mạnh quá…',
          '"Rắc!" — chiếc ghế nhỏ bị gãy mất rồi! Tóc Vàng giật mình, buồn ngủ díp mắt, bèn đi lên phòng ngủ.'
        ],
        funPhrase: 'Rắc! Ôi, gãy ghế rồi!',
        echoWord: 'Cái ghế',
        parentPrompt: {
          '18-24': 'Chỉ ghế trong nhà: "Ghế! Ngồi!"',
          '24-30': 'Hỏi bé: "Ghế của ai bị gãy?" (Của Gấu Con!).',
          '30-36': 'Hỏi bé: "Lỡ làm hỏng đồ của bạn, mình nên nói gì?"'
        }
      },
      {
        title: 'Ba chiếc giường',
        emoji: '🛏️',
        sfx: 'lullaby',
        paragraphs: [
          'Trên lầu có ba chiếc giường. Giường to: "Cao quá!" Giường vừa: "Rộng quá!" Giường nhỏ: "Vừa ơi là vừa!"',
          'Tóc Vàng nằm lên giường nhỏ của Gấu Con, đắp chăn, ngủ ngon lành: "Khò… khò…"',
          'Lúc đó, ba chú gấu đi dạo về. Bố Gấu nói giọng trầm: "Ai đã ăn cháo của ta?" Gấu Con kêu: "Ai ăn hết cháo của con rồi!"'
        ],
        funPhrase: 'Khò khò! Ai ngủ trên giường của con?',
        echoWord: 'Đi ngủ',
        parentPrompt: {
          '18-24': 'Nằm xuống giả vờ ngủ cùng bé: "Khò khò!"',
          '24-30': 'Đổi giọng to – vừa – nhỏ như ba chú gấu, mời bé bắt chước.',
          '30-36': 'Hỏi bé: "Gấu Con sẽ cảm thấy thế nào khi mất cháo, gãy ghế?"'
        }
      },
      {
        title: 'Xin lỗi và làm bạn',
        emoji: '🤗',
        sfx: 'hug',
        paragraphs: [
          'Gấu Con chạy lên lầu, thấy Tóc Vàng đang ngủ: "Có bạn đang ngủ trên giường con nè!" Tóc Vàng tỉnh dậy, giật mình.',
          'Cô bé ngồi dậy, khoanh tay: "Cháu xin lỗi ạ! Cháu bị lạc, cháu đã vào nhà mà không xin phép."',
          'Mẹ Gấu mỉm cười tha lỗi, nấu thêm bát cháo mới. Tóc Vàng giúp Bố Gấu sửa ghế cho Gấu Con, rồi cả nhà đưa cô bé về tận nhà.'
        ],
        funPhrase: 'Cháu xin lỗi ạ! Mình làm bạn nhé!',
        echoWord: 'Xin lỗi',
        parentPrompt: {
          '18-24': 'Khoanh tay cùng bé: "Xin lỗi ạ!"',
          '24-30': 'Hỏi bé: "Tóc Vàng nói gì với nhà Gấu?" (Xin lỗi!).',
          '30-36': 'Hỏi bé: "Nếu con là Tóc Vàng, con sẽ làm gì cho đúng ngay từ đầu?"'
        }
      }
    ],
    ending: {
      moral: 'Vào nhà ai cũng phải gõ cửa, muốn dùng đồ của ai phải hỏi trước. Lỡ làm sai thì nói xin lỗi và sửa lại nhé.',
      questions: ['Bát cháo nào vừa ăn: to, vừa hay nhỏ?', 'Trước khi vào nhà bạn, con làm gì nào? (Gõ cửa: cốc cốc!)']
    }
  },

  /* =========================================================================
     22. CÔ GÀ MÁI ĐỎ — Truyện dân gian Anh/Nga
     ========================================================================= */
  {
    id: 'ga-mai-do',
    title: 'Cô Gà Mái Đỏ Chăm Chỉ',
    shortTitle: 'Gà Mái Đỏ',
    origin: 'world',
    originLabel: 'Truyện dân gian thế giới',
    bedtimeFriendly: false,
    readMinutes: 4,
    moralTag: '🌾 Chăm chỉ & cùng làm',
    hook: '"Ai giúp tôi gieo hạt nào?" — "Không phải tôi!" Cô Gà Mái Đỏ tự làm hết, từ hạt lúa mì tới ổ bánh mì thơm phức.',
    image: './assets/images/fairy-ga-mai-do.svg',
    themeColor: '#FBECE6',
    accentColor: '#C86247',
    pages: [
      {
        title: 'Những hạt lúa mì nhỏ',
        emoji: '🐔',
        sfx: 'rooster',
        paragraphs: [
          'Ở một nông trại nhỏ, có cô Gà Mái Đỏ sống cùng bạn Mèo, bạn Chó và bạn Vịt.',
          'Một hôm, Gà Mái Đỏ bới đất "cục ta cục tác" và tìm thấy mấy hạt lúa mì vàng nhỏ xíu.',
          'Gà hỏi: "Ai giúp tôi gieo hạt nào?" Mèo nói: "Không phải tôi!" Chó nói: "Không phải tôi!" Vịt nói: "Không phải tôi!"'
        ],
        funPhrase: 'Ai giúp tôi nào? Không phải tôi!',
        echoWord: 'Hạt lúa',
        parentPrompt: {
          '18-24': 'Kêu cùng bé: "Cục ta cục tác!"',
          '24-30': 'Mời bé nói theo các bạn: "Không phải tôi!"',
          '30-36': 'Hỏi bé: "Có mấy bạn sống cùng Gà Mái Đỏ?" (Mèo, Chó, Vịt — 3 bạn!).'
        }
      },
      {
        title: 'Gà tự gieo hạt, tưới cây',
        emoji: '🌱',
        sfx: 'water',
        paragraphs: [
          '"Vậy thì tôi tự làm!" Gà Mái Đỏ lấy mỏ đào lỗ, gieo từng hạt xuống đất, rồi tưới nước "rào rào".',
          'Ngày qua ngày, hạt nảy mầm, lớn thành cây lúa mì cao vút, bông vàng óng ánh dưới nắng.',
          'Gà lại hỏi: "Ai giúp tôi gặt lúa nào?" Mèo, Chó, Vịt lại lắc đầu: "Không phải tôi! Không phải tôi!"'
        ],
        funPhrase: 'Rào rào! Lúa mì lớn rồi!',
        echoWord: 'Tưới cây',
        parentPrompt: {
          '18-24': 'Giơ tay lên cao từ từ như cây lớn: "Lớn! Lớn!"',
          '24-30': 'Hỏi bé: "Gà tưới nước cho cây kêu thế nào?" (Rào rào!).',
          '30-36': 'Kể cho bé: hạt → mầm → cây → bông lúa.'
        }
      },
      {
        title: 'Gặt lúa, xay bột',
        emoji: '🌾',
        sfx: 'wind',
        paragraphs: [
          'Gà Mái Đỏ tự gặt lúa, bó thành từng bó gọn gàng. Rồi gà mang lúa tới cối xay gió, cánh quạt quay "vù vù".',
          'Lúa mì được xay thành bột trắng mịn như tuyết. Gà mang bột về, mệt lắm nhưng rất vui.',
          'Gà hỏi: "Ai giúp tôi làm bánh nào?" Mèo ngáp, Chó nằm, Vịt lim dim: "Không phải tôi đâu!"'
        ],
        funPhrase: 'Vù vù! Cối xay quay tròn!',
        echoWord: 'Bột trắng',
        parentPrompt: {
          '18-24': 'Quay tay tròn như cối xay: "Vù vù!"',
          '24-30': 'Hỏi bé: "Lúa mì xay thành cái gì?" (Bột!).',
          '30-36': 'Hỏi bé: "Gà làm việc một mình, con nghĩ gà có mệt không?"'
        }
      },
      {
        title: 'Bánh mì thơm phức',
        emoji: '🍞',
        sfx: 'sparkle',
        paragraphs: [
          'Gà Mái Đỏ nhào bột, nặn thành ổ bánh tròn, cho vào lò nướng. Chẳng bao lâu, mùi bánh mì thơm lừng bay khắp nông trại.',
          'Mèo hít hà, Chó vẫy đuôi, Vịt chạy lạch bạch tới. Gà hỏi: "Ai muốn ăn bánh mì nào?"',
          'Cả ba bạn reo lên thật to: "Tôi! Tôi! Tôi ạ!"'
        ],
        funPhrase: 'Thơm quá! Tôi! Tôi!',
        echoWord: 'Bánh mì',
        parentPrompt: {
          '18-24': 'Hít hà cùng bé: "Thơm quá!"',
          '24-30': 'Giơ tay như các bạn: "Tôi! Tôi!"',
          '30-36': 'Hỏi bé: "Lúc làm việc thì các bạn không giúp, lúc ăn thì sao nhỉ?"'
        }
      },
      {
        title: 'Lần sau mình cùng làm nhé',
        emoji: '🤝',
        sfx: 'celebrate',
        paragraphs: [
          'Gà Mái Đỏ nói: "Các bạn chẳng giúp tôi gieo hạt, gặt lúa hay làm bánh. Hôm nay, ổ bánh này là phần của tôi và các con gà nhỏ."',
          'Mèo, Chó, Vịt cúi đầu ngượng ngùng: "Chúng tớ xin lỗi. Lần sau chúng tớ sẽ cùng giúp bạn!"',
          'Mùa sau, khi Gà hỏi: "Ai giúp tôi gieo hạt nào?" cả ba bạn đều giơ tay: "Tôi! Tôi! Tôi!" Và lần ấy, cả nhà cùng chia nhau ổ bánh mì thật to.'
        ],
        funPhrase: 'Cùng làm, cùng ăn! Vui quá!',
        echoWord: 'Cùng làm',
        parentPrompt: {
          '18-24': 'Vỗ tay cùng bé: "Cùng làm! Giỏi quá!"',
          '24-30': 'Hỏi bé: "Lần sau các bạn có giúp Gà không?" (Có!).',
          '30-36': 'Rủ bé cùng làm một việc nhỏ: cất đồ chơi, tưới cây.'
        }
      }
    ],
    ending: {
      moral: 'Cùng nhau làm việc thì việc gì cũng nhẹ nhàng, và niềm vui khi được chia phần sẽ ngọt ngào hơn.',
      questions: ['Gà Mái Đỏ làm ra cái bánh gì?', 'Hôm nay con giúp mẹ cất đồ chơi nhé: "Con giúp mẹ ạ!"']
    }
  }
];
