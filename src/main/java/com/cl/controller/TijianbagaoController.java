package com.cl.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Calendar;
import java.util.Map;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;
import javax.servlet.http.HttpServletRequest;

import com.cl.utils.ValidatorUtils;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.cl.annotation.IgnoreAuth;

import com.cl.entity.TijianbagaoEntity;
import com.cl.entity.view.TijianbagaoView;
import com.cl.entity.ChongwuxinxiEntity;

import com.cl.service.TijianbagaoService;
import com.cl.service.ChongwuxinxiService;
import com.cl.utils.PageUtils;
import com.cl.utils.R;
import com.cl.utils.MPUtil;


/**
 * 体检报告
 * 后端接口
 * @author
 * @email
 * @date 2025-12-25 16:00:00
 */
@RestController
@RequestMapping("/tijianbagao")
public class TijianbagaoController {
    @Autowired
    private TijianbagaoService tijianbagaoService;

    @Autowired
    private ChongwuxinxiService chongwuxinxiService;






    /**
     * 后端列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,TijianbagaoEntity tijianbagao,
                  HttpServletRequest request){
        EntityWrapper<TijianbagaoEntity> ew = new EntityWrapper<TijianbagaoEntity>();

        // 获取当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        // 如果是用户角色，只能查看自己宠物的体检报告
        if("yonghu".equals(tableName) && userId != null) {
            // 查询当前用户拥有的宠物ID列表
            List<Long> chongwuIds = getUserChongwuIds(userId);

            if(chongwuIds != null && !chongwuIds.isEmpty()) {
                ew.in("chongwu_id", chongwuIds);
            } else {
                // 如果用户没有宠物，返回空列表
                ew.eq("chongwu_id", -1L); // 不存在的ID，确保返回空
            }
        }

        PageUtils page = tijianbagaoService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, tijianbagao), params), params));

        return R.ok().put("data", page);
    }

    /**
     * 前端列表
     */
    @IgnoreAuth
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,TijianbagaoEntity tijianbagao,
                  HttpServletRequest request){
        EntityWrapper<TijianbagaoEntity> ew = new EntityWrapper<TijianbagaoEntity>();

        // 获取当前登录用户ID
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        // 如果是用户角色，只能查看自己宠物的体检报告
        if("yonghu".equals(tableName) && userId != null) {
            // 查询当前用户拥有的宠物ID列表
            List<Long> chongwuIds = getUserChongwuIds(userId);

            if(chongwuIds != null && !chongwuIds.isEmpty()) {
                ew.in("chongwu_id", chongwuIds);
            } else {
                // 如果用户没有宠物，返回空列表
                ew.eq("chongwu_id", -1L);
            }
        }

        PageUtils page = tijianbagaoService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, tijianbagao), params), params));
        return R.ok().put("data", page);
    }

    /**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( TijianbagaoEntity tijianbagao){
        EntityWrapper<TijianbagaoEntity> ew = new EntityWrapper<TijianbagaoEntity>();
        ew.allEq(MPUtil.allEQMapPre( tijianbagao, "tijianbagao"));
        return R.ok().put("data", tijianbagaoService.selectListView(ew));
    }

    /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(TijianbagaoEntity tijianbagao){
        EntityWrapper< TijianbagaoEntity> ew = new EntityWrapper< TijianbagaoEntity>();
        ew.allEq(MPUtil.allEQMapPre( tijianbagao, "tijianbagao"));
        TijianbagaoView tijianbagaoView =  tijianbagaoService.selectView(ew);
        return R.ok("查询体检报告成功").put("data", tijianbagaoView);
    }

    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id, HttpServletRequest request){
        TijianbagaoEntity tijianbagao = tijianbagaoService.selectById(id);

        // 权限验证：普通用户只能查看自己宠物的体检报告
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(tijianbagao != null && !isUserChongwu(userId, tijianbagao.getChongwuId())) {
                return R.error("无权查看他人宠物的体检报告");
            }
        }

        tijianbagao = tijianbagaoService.selectView(new EntityWrapper<TijianbagaoEntity>().eq("id", id));
        return R.ok().put("data", tijianbagao);
    }

    /**
     * 前端详情
     */
    @IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id, HttpServletRequest request){
        TijianbagaoEntity tijianbagao = tijianbagaoService.selectById(id);

        // 权限验证：普通用户只能查看自己宠物的体检报告
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(tijianbagao != null && !isUserChongwu(userId, tijianbagao.getChongwuId())) {
                return R.error("无权查看他人宠物的体检报告");
            }
        }

        tijianbagao = tijianbagaoService.selectView(new EntityWrapper<TijianbagaoEntity>().eq("id", id));
        return R.ok().put("data", tijianbagao);
    }




    /**
     * 后端保存
     */
    @RequestMapping("/save")
    public R save(@RequestBody TijianbagaoEntity tijianbagao, HttpServletRequest request){
        tijianbagao.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());

        // 权限验证：普通用户只能为自己的宠物创建体检报告
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(tijianbagao.getChongwuId() != null && !isUserChongwu(userId, tijianbagao.getChongwuId())) {
                return R.error("无权为他人宠物创建体检报告");
            }
        }

        //ValidatorUtils.validateEntity(tijianbagao);
        tijianbagaoService.insert(tijianbagao);
        return R.ok();
    }

    /**
     * 前端保存
     */
    @RequestMapping("/add")
    public R add(@RequestBody TijianbagaoEntity tijianbagao, HttpServletRequest request){
        tijianbagao.setId(new Date().getTime()+new Double(Math.floor(Math.random()*1000)).longValue());

        // 权限验证：普通用户只能为自己的宠物创建体检报告
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            if(tijianbagao.getChongwuId() != null && !isUserChongwu(userId, tijianbagao.getChongwuId())) {
                return R.error("无权为他人宠物创建体检报告");
            }
        }

        //ValidatorUtils.validateEntity(tijianbagao);
        tijianbagaoService.insert(tijianbagao);
        return R.ok();
    }



    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    public R update(@RequestBody TijianbagaoEntity tijianbagao, HttpServletRequest request){
        // 权限验证：普通用户只能修改自己宠物的体检报告
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            TijianbagaoEntity entity = tijianbagaoService.selectById(tijianbagao.getId());
            if(entity != null && !isUserChongwu(userId, entity.getChongwuId())) {
                return R.error("无权修改他人宠物的体检报告");
            }
        }

        //ValidatorUtils.validateEntity(tijianbagao);
        tijianbagaoService.updateById(tijianbagao);//全部更新
        return R.ok();
    }





    /**
     * 删除
     */
    @RequestMapping("/delete")
    public R delete(@RequestBody Long[] ids, HttpServletRequest request){
        // 权限验证：普通用户只能删除自己宠物的体检报告
        Long userId = (Long) request.getSession().getAttribute("userId");
        String tableName = (String) request.getSession().getAttribute("tableName");

        if("yonghu".equals(tableName) && userId != null) {
            for(Long id : ids) {
                TijianbagaoEntity entity = tijianbagaoService.selectById(id);
                if(entity != null && !isUserChongwu(userId, entity.getChongwuId())) {
                    return R.error("无权删除他人宠物的体检报告");
                }
            }
        }

        tijianbagaoService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }

    /**
     * 获取用户的宠物ID列表
     */
    private List<Long> getUserChongwuIds(Long userId) {
        EntityWrapper<ChongwuxinxiEntity> wrapper = new EntityWrapper<ChongwuxinxiEntity>();
        wrapper.eq("userid", userId);
        List<ChongwuxinxiEntity> chongwuList = chongwuxinxiService.selectList(wrapper);

        if(chongwuList != null && !chongwuList.isEmpty()) {
            return chongwuList.stream()
                    .map(ChongwuxinxiEntity::getId)
                    .collect(Collectors.toList());
        }
        return new ArrayList<>();
    }

    /**
     * 判断宠物是否属于该用户
     */
    private boolean isUserChongwu(Long userId, Long chongwuId) {
        if(chongwuId == null) {
            return false;
        }
        ChongwuxinxiEntity chongwu = chongwuxinxiService.selectById(chongwuId);
        return chongwu != null && userId.equals(chongwu.getUserid());
    }








}