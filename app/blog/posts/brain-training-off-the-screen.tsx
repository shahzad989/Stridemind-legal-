import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';
import { BlogPost, P, H2, Callout, Finding, Sources, TextLink } from './shared';

// The third launch post, chosen to back the "brain games off the screen"
// positioning pillar. The narrow-transfer critique of seated brain games is
// stated fairly (they do improve the trained task) and the combined-training
// claim leans on Gavelin 2021, the strongest citation for "simultaneous
// beats separate." Method-level claims only, per the marketing stance.
function Content() {
  return (
    <>
      <P>
        Brain training apps reliably make you better at the exercises inside the app. The harder
        question is whether that sharpness travels into the rest of your life. This article looks
        at what the research says about seated brain games, what changes when you add physical
        movement, and why doing both at the same time appears to work best of all.
      </P>

      <H2>The honest case for and against brain games</H2>
      <P>
        First, the fair version of the story. Practicing memory puzzles, speed games, and attention
        drills does improve your scores on those puzzles, games, and drills. That is real learning,
        and there is nothing wrong with enjoying it.
      </P>
      <P>
        The catch is what researchers call narrow transfer. Improvement tends to stay close to the
        trained task. Getting faster at a matching game on a tablet does not automatically make you
        sharper in a busy supermarket, because the supermarket asks your brain to do its thinking
        while your body is navigating the world. A quiet couch and a touchscreen never rehearse
        that combination.
      </P>

      <H2>What movement adds</H2>
      <P>
        Physical exercise has its own well documented benefits for the aging brain, from blood flow
        to mood to sleep. So an obvious idea suggests itself: if mental exercise helps and physical
        exercise helps, do both. The interesting research question was never whether to combine
        them, but how. Should you do your brain training and your walk separately, or at the same
        time?
      </P>

      <H2>At the same time beats taking turns</H2>
      <P>
        A 2021 network meta-analysis in Ageing Research Reviews, a study design built to rank
        competing approaches against each other, compared the options across randomized trials in
        older adults. Simultaneous training, meaning cognitive and physical exercise performed
        together, came out as the most effective approach for overall cognition. It outperformed
        doing the two separately, and it outperformed either one alone.
      </P>
      <Finding source="Gavelin et al., Ageing Research Reviews, 2021. Network meta-analysis of randomized controlled trials.">
        Simultaneous combined cognitive and physical training was the most efficacious approach for
        cognition in older adults, outperforming sequential combinations, cognitive training alone,
        and physical exercise alone.
      </Finding>
      <P>
        A head-to-head trial points the same way, and it is worth being precise about what it
        showed. In a 2014 multicenter randomized trial, older adults who added computerized
        cognitive training to a strength and balance program improved more than the group doing
        the identical physical program alone on three specific things: walking while thinking,
        starting to walk, and dividing their attention. Fear of falling and fall rates improved
        markedly in both groups, with no measurable gap between them, so the credit for those
        belongs to the strength and balance work rather than to the cognitive layer.
      </P>
      <Finding source="van het Reve & de Bruin, BMC Geriatrics, 2014. 182 older adults, mean age 81.5.">
        Adding cognitive training to strength-balance exercise produced further gains in dual-task
        walking, gait initiation, and divided attention beyond the exercise alone. Falls fell by
        more than 80 percent during the training period, in both groups equally.
      </Finding>

      <H2>Why walking is the natural place to do this</H2>
      <P>
        If simultaneous training wins, the practical question becomes where to fit it. Walking is
        the answer hiding in plain sight. It is the physical activity most adults already
        do, it needs no equipment, and it happens in the real conditions your brain actually needs
        to handle: uneven pavement, background noise, other people.
      </P>
      <Callout>
        A walk also solves the screen problem. Training through your ears instead of your eyes
        means your head stays up and your attention stays on the world, which is exactly the
        situation the training is meant to prepare you for.
      </Callout>

      <H2>How Stridemind puts this into practice</H2>
      <P>
        Stridemind was built to take brain training off the screen and onto your daily walk. Each
        stride is a guided audio session of five to fifteen minutes in which a narrator gives your
        mind a job, such as holding numbers in memory or spotting patterns, while you walk with
        your phone in your pocket. It is the simultaneous approach from the research above, shaped
        into something you can do on an ordinary Tuesday.
      </P>
      <P>
        If you are weighing this against a brain training subscription you already pay for, we set
        out the comparison directly, including the transfer criticism and what we do not claim, in{' '}
        <TextLink href="/brain-training-alternatives">do brain training apps actually work</TextLink>.
      </P>
      <P>
        If you are new to the idea, start with our{' '}
        <TextLink href="/blog/what-is-dual-task-training">plain-English guide to dual-task training</TextLink>,
        or go straight to the evidence on our <TextLink href="/science">science page</TextLink>. When
        you are ready to try a stride, Stridemind is{' '}
        free to download on the <TextLink href={APP_STORE_URL}>App Store</TextLink> and{' '}
        <TextLink href={PLAY_STORE_URL}>Google Play</TextLink>.
      </P>

      <Sources
        items={[
          'Gavelin HM, et al. Combined physical and cognitive training for older adults with and without cognitive impairment: a systematic review and network meta-analysis of randomized controlled trials. Ageing Research Reviews, 2021.',
          'van het Reve E, de Bruin ED. Strength-balance supplemented with computerized cognitive training to improve dual task gait and divided attention in older adults: a multicenter randomized-controlled trial. BMC Geriatrics, 2014.',
        ]}
      />
    </>
  );
}

export const post: BlogPost = {
  slug: 'brain-training-off-the-screen',
  title: 'Brain Training Works Better Off the Screen, and the Research Explains Why',
  description:
    'Seated brain games mostly improve the game itself. Research suggests thinking and moving at the same time works better. Here is the evidence.',
  datePublished: '2026-07-13',
  dateModified: '2026-08-22',
  readingMinutes: 5,
  Content,
};
