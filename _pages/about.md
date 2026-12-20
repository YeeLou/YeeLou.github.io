---
permalink: /
title: "Yi Lu (芦毅)"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

I'm a Ph.D. student of [Computational Imaging Technology & Engineering Lab](https://cite.nju.edu.cn) at [Nanjing University](https://www.nju.edu.cn/en/). My research interests include human motion capture, motion understanding, human-robot interaction, humanoid robot motion control, and teleoperation.  

<section id="publications">
  <h2>Publications</h2>
  {% include base_path %}
  {% for post in site.publications reversed %}
    {% include archive-single.html %}
  {% endfor %}
</section>  

<section id="papers">
  <h2>Papers</h2>

  <div class="list__item">
    <article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">
      <div class="archive__item-teaser">
        <a href="https://yeelou.github.io/MirrorMan-web/" target="_blank" rel="noopener">
          <img src="{{ base_path }}/images/lu2026mirrorman.jpg" alt="MirrorMan Teaser">
        </a>
      </div>
      <div class="archive__item-body">
        <h2 class="archive__item-title" itemprop="headline">
          <a href="https://yeelou.github.io/MirrorMan-web/" target="_blank" rel="noopener">MirrorMan: Closing the Loop from Monocular Video to Real-Time Humanoid Imitation</a>
        </h2>
        <p class="page__author"><strong>Yi Lu</strong>*, Tianyu Xiong*, Qiu Shen†, Xun Cao.</p>
        <p class="paper__links"><a href="https://yeelou.github.io/MirrorMan-web/" target="_blank" rel="noopener">Project Page</a> / <a href="https://github.com/YeeLou/MirrorMan" target="_blank" rel="noopener">Code</a></p>
      </div>
    </article>
  </div>

  <div class="list__item">
    <article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">
      <div class="archive__item-teaser">
        <a href="https://bear-ty.github.io/MooM_web/" target="_blank" rel="noopener">
          <img src="{{ base_path }}/images/xiong2026moom.jpg" alt="MooM Teaser">
        </a>
      </div>
      <div class="archive__item-body">
        <h2 class="archive__item-title" itemprop="headline">
          <a href="https://bear-ty.github.io/MooM_web/" target="_blank" rel="noopener">MooM: A Unified Multimodal Motion Engine for Heterogeneous Humanoids</a>
        </h2>
        <p class="page__author">Tianyu Xiong, <strong>Yi Lu</strong>, Qiu Shen†, Xun Cao.</p>
        <p class="paper__links"><a href="https://arxiv.org/abs/2612.26521" class="paper-url" target="_blank" rel="noopener">Paper</a> / <a href="https://bear-ty.github.io/MooM_web/" target="_blank" rel="noopener">Project Page</a> / <a href="https://github.com/bear-ty/MooM" target="_blank" rel="noopener">Code</a></p>
      </div>
    </article>
  </div>

  <div class="list__item">
    <article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">
      <div class="archive__item-teaser">
        <a href="https://bear-ty.github.io/Trackback_web/" target="_blank" rel="noopener">
          <img src="{{ base_path }}/images/xiong2026trackback.jpg" alt="TrackBack Teaser">
        </a>
      </div>
      <div class="archive__item-body">
        <h2 class="archive__item-title" itemprop="headline">
          <a href="https://bear-ty.github.io/Trackback_web/" target="_blank" rel="noopener">TrackBack: Improving Humanoid Motion Executability via Closed-Loop Execution Feedback</a>
        </h2>
        <p class="page__author">Tianyu Xiong*, <strong>Yi Lu</strong>*, Qingrui Zhao, Xiao-Xiao Long, Qiu Shen†, Xun Cao.</p>
        <p class="paper__links"><a href="https://arxiv.org/abs/2612.16392" class="paper-url" target="_blank" rel="noopener">Paper</a> / <a href="https://bear-ty.github.io/Trackback_web/" target="_blank" rel="noopener">Project Page</a> / <a href="https://github.com/bear-ty/Trackback" target="_blank" rel="noopener">Code</a></p>
      </div>
    </article>
  </div>

  <div class="list__item">
    <article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">
      <div class="archive__item-teaser">
        <a href="https://jtthhhh.github.io/Emog-web/" target="_blank" rel="noopener">
          <img src="{{ base_path }}/images/lu2026emog.jpg" alt="EMoG Teaser">
        </a>
      </div>
      <div class="archive__item-body">
        <h2 class="archive__item-title" itemprop="headline">
          <a href="https://jtthhhh.github.io/Emog-web/" target="_blank" rel="noopener">EMoG: Emotion-Modulated Gait Generation for Expressive Humanoid Locomotion</a>
        </h2>
        <p class="page__author"><strong>Yi Lu</strong>*, Tianhao Jiang*, Honglong Tian, Yumeng Zhang, Qingrui Zhao, Zhengtao Wang, Xiao-Xiao Long, Qiu Shen†, Xun Cao.</p>
        <p class="paper__links"><a href="https://arxiv.org/abs/2609.14432" class="paper-url" target="_blank" rel="noopener">Paper</a> / <a href="https://jtthhhh.github.io/Emog-web/" target="_blank" rel="noopener">Project Page</a></p>
      </div>
    </article>
  </div>

  <div class="list__item">
    <article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">
      <div class="archive__item-teaser">
        <a href="https://bear-ty.github.io/Beyondretarget_page/" target="_blank" rel="noopener">
          <img src="{{ base_path }}/images/xiong2026beyondretarget.jpg" alt="BeyondRetarget Teaser">
        </a>
      </div>
      <div class="archive__item-body">
        <h2 class="archive__item-title" itemprop="headline">
          <a href="https://bear-ty.github.io/Beyondretarget_page/" target="_blank" rel="noopener">BeyondRetarget: Learning Executable Humanoid Motions Directly from Monocular Video</a>
        </h2>
        <p class="page__author">Tianyu Xiong*, <strong>Yi Lu</strong>*, Jinrui Wang, Ziqi Liang, Dandan Lei, Xiaoyang Zhou, Xiao-Xiao Long, Qiu Shen†, Xun Cao.</p>
        <p class="paper__links"><a href="https://arxiv.org/abs/2609.29850" class="paper-url" target="_blank" rel="noopener">Paper</a> / <a href="https://bear-ty.github.io/Beyondretarget_page/" target="_blank" rel="noopener">Project Page</a> / <a href="https://github.com/bear-ty/BeyondRetarget" target="_blank" rel="noopener">Code</a></p>
      </div>
    </article>
  </div>

  <div class="list__item">
    <article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">
      <div class="archive__item-teaser">
        <a href="https://yeelou.github.io/PressMimic/" target="_blank" rel="noopener">
          <img src="{{ base_path }}/images/lu2026pressmimic.jpg" alt="PressMimic Teaser">
        </a>
      </div>
      <div class="archive__item-body">
        <h2 class="archive__item-title" itemprop="headline">
          <a href="https://yeelou.github.io/PressMimic/" target="_blank" rel="noopener">PressMimic: Pressure-Guided Motion Capture and Control for Humanoid Robot Imitation</a>
        </h2>
        <p class="page__author"><strong>Yi Lu</strong>*, Shenghao Ren*, Tianyu Xiong, Zhaoxiang Li, Jiaqi Li, He Zhang, Tao Yu, Qiu Shen†, Xun Cao.</p>
        <p class="paper__links"><a href="https://arxiv.org/abs/2606.26741" class="paper-url" target="_blank" rel="noopener">Paper</a> / <a href="https://yeelou.github.io/PressMimic/" target="_blank" rel="noopener">Project Page</a></p>
      </div>
    </article>
  </div>

  <div class="list__item">
    <article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">
      <div class="archive__item-teaser">
        <a href="https://arxiv.org/abs/2507.00917" target="_blank" rel="noopener">
          <img src="{{ base_path }}/images/long2025survey.jpg" alt="Embodied World Models Survey Teaser">
        </a>
      </div>
      <div class="archive__item-body">
        <h2 class="archive__item-title" itemprop="headline">
          <a href="https://arxiv.org/abs/2507.00917" target="_blank" rel="noopener">A Survey: Learning Embodied Intelligence from Physical Simulators and World Models</a>
        </h2>
        <p class="page__author">Xiaoxiao Long*, Qingrui Zhao*, Kaiwen Zhang*, Zihao Zhang*, Dingrui Wang*, Yumeng Liu*, Zhengjie Shu*, <strong>Yi Lu</strong>*, Shouzheng Wang*, Xinzhe Wei*, Wei Li, Wei Yin, Yao Yao, Jia Pan, Qiu Shen, Ruigang Yang, Xun Cao†, Qionghai Dai.</p>
        <p class="paper__links"><a href="https://arxiv.org/abs/2507.00917" class="paper-url" target="_blank" rel="noopener">Paper</a> / <a href="https://github.com/NJU3DV-LoongGroup/Embodied-World-Models-Survey" target="_blank" rel="noopener">Code</a></p>
      </div>
    </article>
  </div>

  <div class="list__item">
    <article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">
      <div class="archive__item-teaser">
        <a href="https://nju3dv-humanoidgroup.github.io/nmr.github.io/" target="_blank" rel="noopener">
          <img src="{{ base_path }}/images/zhao2026nmr.jpg" alt="Make Tracking Easy Teaser">
        </a>
      </div>
      <div class="archive__item-body">
        <h2 class="archive__item-title" itemprop="headline">
          <a href="https://nju3dv-humanoidgroup.github.io/nmr.github.io/" target="_blank" rel="noopener">Make Tracking Easy: Neural Motion Retargeting for Humanoid Whole-body Control</a>
        </h2>
        <p class="page__author">Qingrui Zhao, Kaiyue Yang, Xiyu Wang, Shiqi Zhao, <strong>Yi Lu</strong>, Xinfang Zhang, Qiu Shen, Xiao-Xiao Long†, Xun Cao†.</p>
        <p class="paper__links"><a href="https://arxiv.org/abs/2603.22201" class="paper-url" target="_blank" rel="noopener">Paper</a> / <a href="https://nju3dv-humanoidgroup.github.io/nmr.github.io/" target="_blank" rel="noopener">Project Page</a> / <a href="https://github.com/NJU3DV-HumanoidGroup/MakeTrackingEasy" target="_blank" rel="noopener">Code</a></p>
      </div>
    </article>
  </div>

  <div class="list__item">
    <article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">
      <div class="archive__item-teaser">
        <a href="https://peafowlvla.github.io/" target="_blank" rel="noopener">
          <img src="{{ base_path }}/images/fan2026peafowl.jpg" alt="PEAfowl Teaser">
        </a>
      </div>
      <div class="archive__item-body">
        <h2 class="archive__item-title" itemprop="headline">
          <a href="https://peafowlvla.github.io/" target="_blank" rel="noopener">PEAfowl: Perception-Enhanced Multi-View Vision-Language-Action for Bimanual Manipulation</a>
        </h2>
        <p class="page__author">Qingyu Fan, Zhaoxiang Li, Jinrui Hu, <strong>Yi Lu</strong>, Wang Chen, Qiu Shen, Xiao-xiao Long, Yinghao Cai, Tao Lu, Shuo Wang, Xun Cao.</p>
        <p class="paper__links"><a href="https://arxiv.org/abs/2601.17885" class="paper-url" target="_blank" rel="noopener">Paper</a> / <a href="https://peafowlvla.github.io/" target="_blank" rel="noopener">Project Page</a></p>
      </div>
    </article>
  </div>

  <!--
  <div class="list__item">
    <article class="archive__item" itemscope itemtype="http://schema.org/CreativeWork">
      <h2 class="archive__item-title" itemprop="headline">
        <a href="https://www.sciencedirect.com/science/article/abs/pii/S1047320326000337" target="_blank" rel="noopener">Stability Optimization in Action Imitation for Humanoid Robot</a>
      </h2>
      <p class="page__author"><strong>Yi Lu</strong>, Shenghao Ren, Zhiyu Jin, Qiu Shen†.</p>
      <p><i class="venue">Journal of Visual Communication and Image Representation</i>, JVCI, 2026.</p>
      <p><a href="https://www.sciencedirect.com/science/article/abs/pii/S1047320326000337" class="paper-url" target="_blank" rel="noopener">Paper</a></p>
    </article>
  </div>
  -->
</section>


<section id="projects">
  <h2>Projects</h2>
  {% include base_path %}
  {% for post in site.projects reversed %}
    {% include archive-single.html %}
  {% endfor %}
</section>
More details can be available at [Website](https://shenqiu.njucite.cn/MoCapHumanoid/), [NJU CITE-Robotics](https://github.com/NJU-CITE-MoCapHumanoid) and [NJU-3DI](https://github.com/NJU-3DI).
<!-- We look forward to having you join us and grow together. Experience with Python, PyTorch, Linux, and ROS is a plus. -->

<!-- [Robot Teleoperation](https://github.com/YeeLou/Robot-Teleoperation) -->
